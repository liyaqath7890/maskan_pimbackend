import { Router } from 'express';
import controller from './role.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authenticate,
  authorize(['settings.roles.view']),
  controller.getAll
);

router.get(
  '/by-tenant/:tenantId',
  authenticate,
  authorize([]),
  controller.getByTenant
);

router.get(
  '/permissions',
  authenticate,
  authorize(['settings.roles.view']),
  controller.getPermissions
);

router.get(
  '/:id',
  authenticate,
  authorize(['settings.roles.view']),
  controller.getById
);

router.post(
  '/',
  authenticate,
  authorize(['settings.roles.create']),
  controller.create
);

router.put(
  '/:id',
  authenticate,
  authorize(['settings.roles.edit']),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['settings.roles.delete']),
  controller.delete
);

export default router;
