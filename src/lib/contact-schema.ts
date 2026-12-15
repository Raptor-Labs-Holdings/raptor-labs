import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().max(40).optional().default(""),
  email: z.string().trim().email("Please enter a valid email").max(255),
  business: z.string().trim().max(150).optional().default(""),
  description: z.string().trim().min(10, "Please tell us a little more (10+ characters)").max(3000),
  consent: z.literal(true, { message: "Please agree so we can respond" }),
  trap: z.string().max(200).optional().default(""),
});
export type ContactInput = z.infer<typeof contactSchema>;
