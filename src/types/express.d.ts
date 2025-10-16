import { PaymentQuery } from "../schemas/getPaymentsQuery";
import { WebhookInput } from "../schemas/webhook";

declare global {
  namespace Express {
    interface Request {
      validatedQuery?: PaymentQuery;
      validatedBody?: WebhookInput;
    }
  }
}