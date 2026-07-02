import { Router } from 'express';
import controller from './user.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authenticate,
  authorize(['settings.users.view']),
  controller.getAll
);

router.get(
  '/:id',
  authenticate,
  authorize(['settings.users.view']),
  controller.getById
);

router.post(
  '/invite',
  authenticate,
  authorize(['settings.users.create']),
  controller.invite
);

router.put(
  '/:id',
  authenticate,
  authorize(['settings.users.edit']),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['settings.users.delete']),
  controller.delete
);

export default router;
