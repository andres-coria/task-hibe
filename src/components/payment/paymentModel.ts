import {PrismaClient} from "../../generated/prisma/client";
import { PaymentQueryType } from "./schemas/getPaymentsSchema";
import { IdempotencyHeaderType } from "./schemas/idempotencyHeaderSchema";
import { PaymentCreateInputType } from "./schemas/paymentCreateBodySchema";
import { WebhookInputType } from "./schemas/webhookSchema";

const prisma = new PrismaClient();

export async function getPayments(params:PaymentQueryType) {
   
    const { status, limit, cursor } = params;

    const where: any = {};
    if (status) where.status = status;

    const options: any = {
        where,
        take: limit,
    };
  
    if (cursor) {
        options.cursor = { id: cursor };
        options.skip = 1;
    }

    const payments = await prisma.payment.findMany(options);

    const nextCursor = payments.length === limit ? payments[payments.length - 1].id : null;

    return { payments, nextCursor };
}

export async function storePayment(headerParam: IdempotencyHeaderType, bodyParam: PaymentCreateInputType) {
    
    console.log("hea",headerParam);
    console.log(bodyParam);
return

}
export async function getPaymentByUuid(uuid: string) {

    //UUID is NOT unique if was batch processed?
    const payment = await prisma.payment.findFirst ({
        where: { idempotencyKey: uuid },
        include: { payer: true, history: true },
    });

    return payment;
}

export async function webhook(params:WebhookInputType) {

   
    
}
