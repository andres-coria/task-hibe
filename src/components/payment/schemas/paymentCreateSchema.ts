import { z } from "zod";
import { idempotencyHeaderSchema } from "./idempotencyHeaderSchema";
import { paymentCreateBodySchema } from "./paymentCreateBodySchema";

export const paymentRequestSchema = z.object({
  headers: idempotencyHeaderSchema,
  body: paymentCreateBodySchema,
});

export type PaymentRequestType = z.infer<typeof paymentRequestSchema>;