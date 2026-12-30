"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { contactSchema, NEED_OPTIONS, REPLY_OPTIONS, SERVICE_OPTIONS, type ContactInput } from "@/lib/contactSchema";
import { buttonClass } from "@/components/ui/Button";
import { company } from "@/content/company";

/** Wall-clock time used for the anti-bot fill-time check. */
const nowMs = () => Date.now();

const REPLY_ICONS = { WhatsApp: MessageCircle, "Phone call": Phone, Email: Mail };

type Status = { kind: "idle" } | { kind: "success" } | { kind: "whatsapp"; url: string } | { kind: "error"; message: string };

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      details: "",
      need: "",
      preferred: "WhatsApp",
      website: "",
      service: (SERVICE_OPTIONS as readonly string[]).includes(defaultService ?? "") ? (defaultService as ContactInput["service"]) : undefined,
      startedAt: 0,
    },
  });

  // Stamp the render time on the client only (avoids hydration mismatch).
  useEffect(() => setValue("startedAt", nowMs()), [setValue]);

  const preferred = useWatch({ control, name: "preferred" });

  const onSubmit = async (data: ContactInput) => {
    setStatus({ kind: "idle" });
    // WhatsApp needs no server: open a chat with the answers already written.
    if (data.preferred === "WhatsApp") {
      const text = [
        "Hello Maxim, I have an enquiry.",
        `Name: ${data.name}`,
        data.company && `Company: ${data.company}`,
        `I need: ${data.service}${data.need ? ` (${data.need})` : ""}`,
        `Details: ${data.details}`,
      ].filter(Boolean).join("\n");
      const url = `https://wa.me/${company.phone.whatsapp}?text=${encodeURIComponent(text)}`;
      const chat = window.open(url, "_blank");
      if (chat) chat.opener = null;
      setStatus({ kind: "whatsapp", url });
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
      setStatus({ kind: "success" });
      reset();
      setValue("startedAt", nowMs());
    } catch (e) {
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Something went wrong." });
    }
  };

  const field = "w-full border-[1.5px] border-line bg-light px-3.5 py-3 text-[15px] transition-colors focus:border-blue focus:bg-white focus:outline-none aria-[invalid=true]:border-red";
  const chip = "flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 border-[1.5px] border-line bg-white px-3.5 py-2 text-center text-[13.5px] font-semibold leading-tight transition-colors hover:border-navy has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid min-w-0 gap-y-8 p-[clamp(20px,3vw,44px)]">
      <Step n={1} title="What do you need?" hint="Tap one" error={errors.service?.message}>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {SERVICE_OPTIONS.map((o) => (
            <label key={o} className={chip}>
              <input type="radio" value={o} className="sr-only" {...register("service")} />
              {o}
            </label>
          ))}
        </div>
      </Step>

      <Step n={2} title="Tell us about the job" hint="A few words are enough" error={errors.details?.message}>
        <div className="mb-3 flex flex-wrap gap-2">
          {NEED_OPTIONS.map((o) => (
            <label key={o} className={`${chip} rounded-full`}>
              <input type="radio" value={o} className="sr-only" {...register("need")} />
              {o}
            </label>
          ))}
        </div>
        <textarea
          id="q-details"
          aria-label="Job details"
          rows={4}
          className={`${field} resize-y`}
          aria-invalid={!!errors.details}
          placeholder="Example: radiator for a 500 kVA diesel generator in Lahore"
          {...register("details")}
        />
      </Step>

      <Step n={3} title="How should we reply?" hint="Your choice">
        <div className="grid grid-cols-3 gap-2">
          {REPLY_OPTIONS.map((o) => {
            const I = REPLY_ICONS[o];
            return (
              <label key={o} className={`${chip} min-h-[68px] flex-col gap-1.5 px-1.5`}>
                <input type="radio" value={o} className="sr-only" {...register("preferred")} />
                <I className="size-5" aria-hidden />
                {o}
              </label>
            );
          })}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field id="q-name" label="Your name" required error={errors.name?.message}>
            <input id="q-name" autoComplete="name" className={field} aria-invalid={!!errors.name} {...register("name")} />
          </Field>
          <Field id="q-company" label="Company (optional)" error={errors.company?.message}>
            <input id="q-company" autoComplete="organization" className={field} {...register("company")} />
          </Field>
          {preferred === "Phone call" && (
            <Field id="q-phone" label="Phone number" required full error={errors.phone?.message}>
              <input id="q-phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} {...register("phone")} />
            </Field>
          )}
          {preferred === "Email" && (
            <Field id="q-email" label="Email address" required full error={errors.email?.message}>
              <input id="q-email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} {...register("email")} />
            </Field>
          )}
        </div>
      </Step>

      {/* Spam protection: visually hidden honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

      <div role="status" aria-live="polite" className="-my-2 empty:hidden">
        {status.kind === "whatsapp" && (
          <p className="flex gap-2.5 border-l-[3px] border-[#1E8E4E] bg-[#EAF5EE] p-3.5 text-sm">
            <CheckCircle2 className="size-5 flex-none text-[#1E8E4E]" />
            <span>
              Your message is ready in WhatsApp. Press send there.{" "}
              <a className="font-bold underline" href={status.url} target="_blank" rel="noopener noreferrer">WhatsApp did not open?</a>
            </span>
          </p>
        )}
        {status.kind === "success" && (
          <p className="flex gap-2.5 border-l-[3px] border-[#1E8E4E] bg-[#EAF5EE] p-3.5 text-sm">
            <CheckCircle2 className="size-5 flex-none text-[#1E8E4E]" /> Thank you — your enquiry has been sent. Our engineering team will be in touch.
          </p>
        )}
        {status.kind === "error" && (
          <p className="flex gap-2.5 border-l-[3px] border-red bg-[#FDECEC] p-3.5 text-sm">
            <TriangleAlert className="size-5 flex-none text-red" />
            <span>
              {status.message} You can also call us on{" "}
              <a className="font-bold underline" href={company.phone.href}>{company.phone.display}</a>.
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[46ch] text-[12.5px] text-muted">Your details are used only to respond to this enquiry.</p>
        <button type="submit" disabled={isSubmitting} className={`${buttonClass("primary")} disabled:opacity-70 max-sm:w-full`}>
          {isSubmitting ? <Loader2 className="size-[18px] animate-spin" /> : null}
          {isSubmitting ? "Sending…" : preferred === "WhatsApp" ? "Send on WhatsApp" : "Send Enquiry"}
          {!isSubmitting && <ArrowRight className="size-[18px]" strokeWidth={2.2} />}
        </button>
      </div>
    </form>
  );
}

function Step({ n, title, hint, error, children }: { n: number; title: string; hint: string; error?: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 flex items-center gap-3">
        <span className="display grid size-8 -skew-x-[14deg] place-items-center bg-red text-[15px] text-white">{n}</span>
        <span className="display text-[18px]">{title}</span>
        <span className="text-[12.5px] text-muted max-sm:hidden">{hint}</span>
      </legend>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red" role="alert">{error}</span>}
    </fieldset>
  );
}

function Field({ id, label, required, error, full, children }: { id: string; label: string; required?: boolean; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="label-head text-[11.5px] tracking-[0.05em]">
        {label} {required && <span className="not-italic text-red">*</span>}
      </label>
      {children}
      {error && <span className="text-xs text-red" role="alert">{error}</span>}
    </div>
  );
}
