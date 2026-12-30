import { z } from "zod";
import { services } from "@/content/services";

export const SERVICE_OPTIONS = [...services.map((s) => s.shortName), "Other / Not sure yet"] as const;

export const REPLY_OPTIONS = ["WhatsApp", "Phone call", "Email"] as const;
export const NEED_OPTIONS = ["New equipment", "Repair", "Design help", "Installation"] as const;

/** Shared by the client form (React Hook Form) and the API route (server-side validation). */
export const contactSchema = z
  .object({
    service: z.enum(SERVICE_OPTIONS, { message: "Please tap what you need." }),
    need: z.enum(NEED_OPTIONS).nullish().or(z.literal("")),
    details: z.string().trim().min(10, "Please tell us a little more (at least 10 letters).").max(4000),
    preferred: z.enum(REPLY_OPTIONS),
    name: z.string().trim().min(2, "Please enter your name.").max(100),
    company: z.string().trim().max(120).optional().or(z.literal("")),
    email: z.string().trim().email("Please enter a valid email address.").max(160).optional().or(z.literal("")),
    phone: z
      .string()
      .trim()
      .max(30)
      .regex(/^([+()\d\s-]{7,})?$/, "Please enter a valid phone number.")
      .optional(),
    /** Honeypot — must stay empty. */
    website: z.string().max(200).optional().or(z.literal("")),
    /** Epoch ms when the form was rendered — used to reject instant bot submissions. */
    startedAt: z.number().int().positive(),
  })
  // Only ask for the contact detail the client's chosen reply method needs.
  .refine((d) => d.preferred !== "Phone call" || !!d.phone, { path: ["phone"], message: "Please enter your phone number.", when: () => true })
  .refine((d) => d.preferred !== "Email" || !!d.email, { path: ["email"], message: "Please enter your email.", when: () => true });

export type ContactInput = z.infer<typeof contactSchema>;
