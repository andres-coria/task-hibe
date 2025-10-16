import {PrismaClient} from "../generated/prisma/client";
import { PaymentQuery } from "../schemas/getPaymentsQuery";
import { WebhookInput } from "../schemas/webhook";

const prisma = new PrismaClient();

export async function getPayments(params:PaymentQuery) {
   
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

export async function getPaymentByUuid(uuid: string) {

    const payment = await prisma.payment.findFirst ({
        where: { idempotencyKey: uuid },
        include: { payer: true, history: true },
    });

    return payment;
}

export async function webhook(params:WebhookInput) {

   
    
}
