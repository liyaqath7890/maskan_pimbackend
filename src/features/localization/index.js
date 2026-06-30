import { Router } from 'express';
import localizationRouter from './localization/localization.routes.js';

const router = Router();

router.use('/localization', localizationRouter);

export default router;
