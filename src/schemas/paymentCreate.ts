import { z } from "zod";
import { CurrencyEnum } from "./enums";

export const idempotencyHeaderSchema = z.object({
  "idempotency-key": z.uuid(),
});

export const paymentCreateSchema = z.object({
  description: z.string().min(1).max(200),
  due_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  amount_cents: z.number().int().positive(),
  currency: CurrencyEnum,
  payer: z.object({
    name: z.string().min(1),
    email: z.email(),
  }),
});

export type PaymentCreateInput = z.infer<typeof paymentCreateSchema>;
