import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email"),
  company: z.string().trim().min(2, "Please enter your company name"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  subject: z.string().trim().min(3, "Please enter a subject"),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a bit more detail in your message"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const demoFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email"),
  company: z.string().trim().min(2, "Please enter your company name"),
  employees: z.string().trim().min(1, "Please select company size"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  preferredDate: z.string().trim().min(1, "Please choose a preferred demo date"),
  requirements: z.string().trim().optional(),
});

export type DemoFormValues = z.infer<typeof demoFormSchema>;

export const employeeSizeOptions = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1000+",
] as const;
