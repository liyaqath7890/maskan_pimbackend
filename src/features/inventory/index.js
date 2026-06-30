import { Router } from 'express';
import inventoryRouter from './inventory/inventory.routes.js';

const router = Router();

router.use('/inventory', inventoryRouter);

export default router;
