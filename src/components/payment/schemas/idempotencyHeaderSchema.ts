import { z } from "zod";

export const idempotencyHeaderSchema = z.object({
  "idempotency-key": z.uuid().nonempty(),
});

export type IdempotencyHeaderType = z.infer<typeof idempotencyHeaderSchema>;