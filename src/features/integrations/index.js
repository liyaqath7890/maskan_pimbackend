import { Router } from 'express';
import integrationsRouter from './integrations/integration.routes.js';

const router = Router();

router.use('/integrations', integrationsRouter);

export default router;
