import z from "zod";

export const loginSchema = z.object({
  email: z.email("Indtast en gyldig email"),
  password: z.string().min(8, "Adgangskoden skal indeholde mindst 8 tegn"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
