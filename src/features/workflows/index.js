import { Router } from 'express';
import workflowsRouter from './workflows/workflow.routes.js';

const router = Router();

router.use('/workflows', workflowsRouter);

export default router;
