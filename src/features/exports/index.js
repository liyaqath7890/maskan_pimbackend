import { Router } from 'express';
import exportsRouter from './exports/export.routes.js';

const router = Router();

router.use('/exports', exportsRouter);

export default router;
