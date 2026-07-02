import { Router } from 'express';
import controller from './family.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './family.validation.js';

const router = Router();

router.get(
  '/',
  authenticate,
  authorize(['read:products']),
  controller.getAll
);

router.get(
  '/:id',
  authenticate,
  authorize(['read:products']),
  getByIdValidation,
  validate,
  controller.getById
);

router.post(
  '/',
  authenticate,
  authorize(['write:products']),
  createValidation,
  validate,
  audit('CREATE_FAMILY'),
  controller.create
);

router.put(
  '/:id',
  authenticate,
  authorize(['write:products']),
  updateValidation,
  validate,
  audit('UPDATE_FAMILY'),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['write:products']),
  deleteValidation,
  validate,
  audit('DELETE_FAMILY'),
  controller.delete
);

export default router;
