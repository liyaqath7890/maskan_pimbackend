import { Router } from 'express';
import attributesRouter from './attributes/attribute.routes.js';

const router = Router();

router.use('/attributes', attributesRouter);

export default router;
