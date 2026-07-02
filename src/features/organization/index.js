import { Router } from 'express';
import orgRouter from './org/org.routes.js';
import tenantRouter from './org/tenant.routes.js';

const router = Router();

router.use('/orgs', orgRouter);
router.use('/tenants', tenantRouter);

export default router;
