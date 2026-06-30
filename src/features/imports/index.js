import { Router } from 'express';
import importsRouter from './imports/import.routes.js';

const router = Router();

router.use('/imports', importsRouter);

export default router;
