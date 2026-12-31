import { z } from "zod";

const mobileSchema = z
  .string()
  .transform((value) => {
    const cleaned = value.replace(/[\s-]/g, "");
    return cleaned.startsWith("+977") ? cleaned.slice(4) : cleaned;
  })
  .refine(
    (value) => /^97\d{8}$/.test(value) || /^98\d{8}$/.test(value),
    "Enter a valid Nepali mobile number",
  );

export const registerSchema = z.object({
  fullName: z.string().trim().min(3, "Full name must be at least 3 characters"),
  mobile: mobileSchema,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain one uppercase letter")
    .regex(/\d/, "Password must contain one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain one special character"),
});

export const loginSchema = z.object({
  mobile: mobileSchema,
  password: z.string().min(1, "Password is required"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
