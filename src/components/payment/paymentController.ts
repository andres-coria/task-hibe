import { NextFunction, Request, Response } from 'express';
import { getPaymentByUuid, storePayment, getPayments } from "./paymentModel"

export const getPaymentsHandler = async( req: Request, res: Response, next: NextFunction ) => {

    try{
        const  {payments:items, nextCursor:cursor }  = await getPayments(req.validatedQuery!);

        return res.status(200).send({items, cursor});
    }
    catch (err){
        next(err);
    }
}

export const storePaymentHandler = async( req: Request , res: Response, next: NextFunction ) => {
   try{
        //const returned = await storePayment(req.validatedHeaders!, req.validatedBody);
        //TODO
    }
    catch (err){
        next(err);
    }

}

export const processBatchHandler = async (req: Request , res: Response, next: NextFunction) => {
    try{
        //TODO
    }
    catch (err){
        next(err);
    }

    
}

export const webhookHandler = async (req: Request , res: Response, next: NextFunction) => {

    try{

        const {payment_id, new_status, reason} = req.validatedBody!;

    //puede venir mas de uno si UUID fue insertado en batch
        const payment = await getPaymentByUuid(payment_id);

        return res.status(200).send({payment});

        ///traigo el payment si esta

        /* chekeo 
        Allowed transitions: pending → paid  AND   paid → reversed
        TODO

        */
    }
     catch (err){
        next(err);
    }
    
}