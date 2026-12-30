import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contactSchema";

/**
 * POST /api/contact
 * Required environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      Resend API key (server-only, never exposed to the browser)
 *   CONTACT_TO_EMAIL    Inbox that receives enquiries
 *   CONTACT_FROM_EMAIL  Verified sender, e.g. "Maxim Website <website@yourdomain.com>"
 */

const MIN_FILL_MS = 3000; // faster than this is almost certainly a bot
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export async function POST(req: Request) {
  // Rate limit
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const data = parsed.data;

  // Spam checks: silently accept-and-drop would be "fake success", so reject explicitly instead.
  if (data.website || now - data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ error: "Submission rejected. Please try again." }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("[contact] Email is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return NextResponse.json({ error: "Online enquiries are temporarily unavailable." }, { status: 503 });
  }

  recent.push(now);
  hits.set(ip, recent);

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "—"],
    ["Reply by", data.preferred],
    ["Email", data.email || "—"],
    ["Phone", data.phone || "—"],
    ["Service", data.service],
    ["Job type", data.need || "—"],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#071B32">New quote request</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#4A5B6E"><b>${k}</b></td><td>${escape(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap"><b>Project details</b><br>${escape(data.details)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${data.details}`;

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
      replyTo: data.email || undefined,
      subject: `Quote request — ${data.service} — ${data.name}`,
      html,
      text,
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("[contact] Resend error:", e);
    return NextResponse.json({ error: "We couldn’t send your enquiry just now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
