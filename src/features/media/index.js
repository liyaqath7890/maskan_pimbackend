import { Router } from 'express';
import mediaRouter from './media/media.routes.js';

const router = Router();

router.use('/media', mediaRouter);

export default router;
