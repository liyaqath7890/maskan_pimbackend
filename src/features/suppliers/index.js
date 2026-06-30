import { Router } from 'express';
import suppliersRouter from './suppliers/supplier.routes.js';

const router = Router();

router.use('/suppliers', suppliersRouter);

export default router;
