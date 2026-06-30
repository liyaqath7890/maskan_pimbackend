import { Router } from 'express';
import pricingRouter from './pricing/pricing.routes.js';

const router = Router();

router.use('/pricing', pricingRouter);

export default router;
