import { Router } from 'express';
import orgRouter from './org/org.routes.js';

const router = Router();

router.use('/org', orgRouter);

export default router;
