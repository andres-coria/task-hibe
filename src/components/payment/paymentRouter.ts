import { Router } from 'express';
import {getPaymentsHandler, storePaymentHandler, processBatchHandler,  webhookHandler } from './paymentController';
import { verifyWebhookToken } from '../../middlewares/authenticate';
import { validateSchema } from '../../middlewares/validateSchema';
import { getPaymentQuerySchema } from './schemas/getPaymentsSchema';
import { webhookSchema } from './schemas/webhookSchema';

const router = Router();

//endpoints
router.get('/payments', validateSchema(getPaymentQuerySchema),  getPaymentsHandler );
router.post('/payments', storePaymentHandler );
router.post('/payments/batch', processBatchHandler );
// webhook
router.post('/webhooks/simulate', verifyWebhookToken, validateSchema(webhookSchema), webhookHandler );

export default router;