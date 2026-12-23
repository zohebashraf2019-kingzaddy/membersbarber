import { z } from "zod";

export const inquiryTypes = ["General inquiry", "Service questions", "Appointment assistance", "Business collaboration", "Career opportunities"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(200).regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter an email address like name@example.com."),
  phone: z.string().trim().max(30, "Enter a shorter phone number.").regex(/^$|^[\d\s()+.\-x]{7,}$/, "Enter a phone number like (775) 555-0100."),
  type: z.enum(inquiryTypes, { message: "Choose an inquiry type." }),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(3000, "Keep it under 3,000 characters."),
  consent: z.literal(true, { message: "Tick the box so we can reply to you." }),
});

export function fieldErrors(e: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of e.issues) out[String(i.path[0])] ??= i.message;
  return out;
}
