import { Router } from 'express';
import controller from './tenant.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authenticate,
  authorize(['settings.tenants.view']),
  controller.getAll
);

router.get(
  '/:id',
  authenticate,
  authorize(['settings.tenants.view']),
  controller.getById
);

router.post(
  '/',
  authenticate,
  authorize(['settings.tenants.create']),
  controller.create
);

router.put(
  '/:id',
  authenticate,
  authorize(['settings.tenants.edit']),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['settings.tenants.delete']),
  controller.delete
);

export default router;
