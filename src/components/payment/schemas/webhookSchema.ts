import { z } from "zod";

export const webhookSchema = z.object({
  payment_id: z.uuid(),
  new_status: z.enum(["paid", "reversed"]),
  reason: z.string().optional(),
});

export type WebhookInputType = z.infer<typeof webhookSchema>;