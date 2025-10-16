import { Router } from 'express';
import {getPaymentsHandler, storePaymentHandler, processBatchHandler,  webhookHandler } from '../controllers/index';
import { verifyWebhookToken } from '../middleware/authenticate';
import { validateSchema } from '../middleware/validateSchema';
import { getPaymentQuerySchema } from '../schemas/getPaymentsQuery';
import { webhookSchema } from '../schemas/webhook';

const router = Router();

//endpoints
router.get('/payments', validateSchema(getPaymentQuerySchema),  getPaymentsHandler );
router.post('/payments', storePaymentHandler );
router.post('/payments/batch', processBatchHandler );
// webhook
router.post('/webhooks/simulate', verifyWebhookToken, validateSchema(webhookSchema), webhookHandler );

export default router;