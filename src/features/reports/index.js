import { Router } from 'express';
import reportsRouter from './reports/report.routes.js';

const router = Router();

router.use('/reports', reportsRouter);

export default router;
