import { Router } from 'express';
import productsRouter from './products/product.routes.js';
import variantsRouter from './variants/variant.routes.js';
import bundlesRouter from './bundles/bundle.routes.js';
import configurableProductsRouter from './configurableProducts/configurableProduct.routes.js';
import digitalProductsRouter from './digitalProducts/digitalProduct.routes.js';
import lifecycleRouter from './lifecycle/lifecycle.routes.js';
import approvalsRouter from './approvals/approval.routes.js';
import publishingRouter from './publishing/publishing.routes.js';
import familiesRouter from './families/family.routes.js';

const router = Router();

router.use('/products', productsRouter);
router.use('/variants', variantsRouter);
router.use('/bundles', bundlesRouter);
router.use('/configurableproducts', configurableProductsRouter);
router.use('/digitalproducts', digitalProductsRouter);
router.use('/lifecycle', lifecycleRouter);
router.use('/approvals', approvalsRouter);
router.use('/publishing', publishingRouter);
router.use('/families', familiesRouter);

export default router;
