import { Router } from 'express';
import categoriesRouter from './categories/categorie.routes.js';

const router = Router();

router.use('/categories', categoriesRouter);

export default router;
