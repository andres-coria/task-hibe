import { Request, Response } from 'express';
import { getPaymentByUuid, getPayments,  } from "../models/payment"



export const getPaymentsHandler = async( req: Request , res: Response ) => {

    const  {payments:items, nextCursor:cursor }  = await getPayments(req.validatedQuery!);

    return res.status(200).send({items, cursor});
}

export const storePaymentHandler = async( req: Request , res: Response ) => {
            /*
            TODO
            */

}

export const processBatchHandler = async (req: Request , res: Response) => {
                        /*  
                        TODO
                    }*/

    
}

export const webhookHandler = async (req: Request , res: Response) => {

    const {payment_id, new_status, reason} = req.validatedBody!;

//puede veniur mas de uno si UUID fue insertado en batch
    const payment = getPaymentByUuid(payment_id);

    return res.status(200).send({payment});

///traigo el payment si esta

/* chekeo 
 Allowed transitions: pending → paid  AND   paid → reversed



    /*       
    TODO

*/


    
}