import { contactSchema } from "@/lib/contactSchema";

/** Cloudflare Pages worker: handles POST /api/contact exactly like the Next.js route; everything else is a static file. */
interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per worker instance

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

async function contact(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405, { Allow: "POST" });

  const ip = req.headers.get("cf-connecting-ip") ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return json({ error: "Too many submissions. Please try again later." }, 429);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Please check the highlighted fields.", issues: parsed.error.flatten().fieldErrors }, 422);
  const data = parsed.data;
  if (data.website || now - data.startedAt < MIN_FILL_MS) return json({ error: "Submission rejected. Please try again." }, 400);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("[contact] Email is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return json({ error: "Online enquiries are temporarily unavailable." }, 503);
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
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: data.email || undefined,
        subject: `Quote request — ${data.service} — ${data.name}`,
        html,
        text,
      }),
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  } catch (e) {
    console.error("[contact] Resend error:", e);
    return json({ error: "We couldn’t send your enquiry just now." }, 502);
  }
  return json({ ok: true });
}

const worker = {
  fetch(req: Request, env: Env) {
    return new URL(req.url).pathname.replace(/\/$/, "") === "/api/contact" ? contact(req, env) : env.ASSETS.fetch(req);
  },
};
export default worker;
