import { z } from "zod";
import { StatusEnum } from "./enums";

export const getPaymentQuerySchema = z.object({
  status: StatusEnum
    .optional(),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(20)
    .optional(),
  cursor: z.coerce
    .number()
    .optional(),
});

export type PaymentQuery = z.infer<typeof getPaymentQuerySchema>;