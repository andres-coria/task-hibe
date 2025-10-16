import { z } from "zod";
import { StatusEnum } from "./enumsShchema";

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

export type PaymentQueryType = z.infer<typeof getPaymentQuerySchema>;