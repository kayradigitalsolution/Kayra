import { z } from "zod";

export const serviceOptions = ["Website Development", "Meta Ads", "Google Ads", "Real Estate Marketing", "Other"] as const;
export const budgetOptions = [
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  businessName: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "Please enter a valid phone number."),
  service: z.enum(serviceOptions, { message: "Please choose a service." }),
  budget: z.enum(budgetOptions, { message: "Please choose a budget range." }),
  details: z.string().trim().min(20, "Please tell us a little more (at least 20 characters).").max(5000),
  /** Honeypot — must stay empty. */
  company_website: z.string().max(0).optional().or(z.literal("")),
  /** Time (ms since epoch) the form was rendered; used to reject instant bot submissions. */
  started_at: z.coerce.number().int().positive().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
