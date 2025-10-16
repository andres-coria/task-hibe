import { PaymentQueryType } from "../schemas/getPaymentsSchema";
import { WebhookInputType } from "../schemas/webhookSchema";
import { IdempotencyHeaderType } from "../schemas/idempotencyHeaderSchema";
import { PaymentCreateInputType } from "../schemas/paymentCreateBodySchema";

declare global {
  namespace Express {
    interface Request {
      validatedQuery?: PaymentQueryType;
      validatedBody?: WebhookInputType | PaymentCreateType;
      validatedHeaders?: IdempotencyHeaderType;    
    }
  }
}