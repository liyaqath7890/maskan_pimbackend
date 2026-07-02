import { Router } from 'express';
import unitsRouter from './units/unit.routes.js';

const router = Router();

router.use('/units', unitsRouter);

export default router;
