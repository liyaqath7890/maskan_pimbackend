import { Router } from 'express';
import mediaRouter from './media/media.routes.js';
import assetTypesRouter from './assetTypes/assetType.routes.js';
import assetFamiliesRouter from './assetFamilies/assetFamily.routes.js';
import assetsRouter from './assets/asset.routes.js';

const router = Router();

router.use('/media', mediaRouter);
router.use('/asset-types', assetTypesRouter);
router.use('/asset-families', assetFamiliesRouter);
router.use('/assets', assetsRouter);

export default router;
