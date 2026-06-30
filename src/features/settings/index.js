import { Router } from 'express';
import settingsRouter from './settings/setting.routes.js';

const router = Router();

router.use('/settings', settingsRouter);

export default router;
