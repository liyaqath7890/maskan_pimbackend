import { Router } from 'express';
import controller from './unit.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';

const router = Router();

router.get('/', authenticate, authorize([]), controller.getAll);
router.get('/:id', authenticate, authorize([]), controller.getById);
router.post('/', authenticate, authorize([]), controller.create);
router.put('/:id', authenticate, authorize([]), controller.update);
router.delete('/:id', authenticate, authorize([]), controller.delete);

export default router;
