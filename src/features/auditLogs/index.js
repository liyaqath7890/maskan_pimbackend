import { Router } from 'express';
import auditLogsRouter from './auditLogs/auditLog.routes.js';

const router = Router();

router.use('/auditlogs', auditLogsRouter);

export default router;
