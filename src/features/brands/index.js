import { Router } from 'express';
import brandsRouter from './brands/brand.routes.js';

const router = Router();

router.use('/brands', brandsRouter);

export default router;
