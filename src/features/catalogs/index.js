import { Router } from 'express';
import catalogsRouter from './catalogs/catalog.routes.js';

const router = Router();

router.use('/catalogs', catalogsRouter);

export default router;
