import { Router } from 'express';
import controller from './assetFamily.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './assetFamily.validation.js';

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
  audit('CREATE_ASSET_FAMILY'),
  controller.create
);

router.put(
  '/:id',
  authenticate,
  authorize(['write:media']),
  updateValidation,
  validate,
  audit('UPDATE_ASSET_FAMILY'),
  controller.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['write:media']),
  deleteValidation,
  validate,
  audit('DELETE_ASSET_FAMILY'),
  controller.delete
);

export default router;
