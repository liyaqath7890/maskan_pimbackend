import { Router } from 'express';
import notificationsRouter from './notifications/notification.routes.js';

const router = Router();

router.use('/notifications', notificationsRouter);

export default router;
