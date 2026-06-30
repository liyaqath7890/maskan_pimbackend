import { Router } from 'express';
import metricsRouter from './metrics/metric.routes.js';

const router = Router();

router.use('/metrics', metricsRouter);

export default router;
