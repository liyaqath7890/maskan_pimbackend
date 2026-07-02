import { Router } from 'express';
import controller from './asset.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './asset.validation.js';

const router = Router();

router.get(
  '/',
  authenticate,
  authorize(['read:media']),
  controller.getAll
);

router.get(
  '/:id',
  authenticate,
  authorize(['read:media']),
  getByIdValidation,
  validate,
  controller.getById
);

router.post(
  '/',
  authenticate,
  authorize(['write:media']),
  createValidation,
  validate,
  audit('CREATE_ASSET'),
  controller.create
);

router.put(
  '/:id',
  authenticate,
  authorize(['write:media']),
  updateValidation,
  validate,
  audit('UPDATE_ASSET'),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['write:media']),
  deleteValidation,
  validate,
  audit('DELETE_ASSET'),
  controller.delete
);

export default router;
