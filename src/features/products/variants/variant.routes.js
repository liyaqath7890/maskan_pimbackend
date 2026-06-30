import { Router } from 'express';
import controller from './variant.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './variant.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/variants:
 *   get:
 *     summary: Retrieve all variants
 *     tags: [Variants]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:variants']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/variants/{id}:
 *   get:
 *     summary: Retrieve a single variant
 *     tags: [Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/:id',
  authenticate,
  authorize(['read:variants']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/variants:
 *   post:
 *     summary: Create a variant
 *     tags: [Variants]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:variants']),
  createValidation,
  validate,
  audit('CREATE_VARIANT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/variants/{id}:
 *   put:
 *     summary: Update a variant
 *     tags: [Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Success
 */
router.put(
  '/:id',
  authenticate,
  authorize(['write:variants']),
  updateValidation,
  validate,
  audit('UPDATE_VARIANT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/variants/{id}:
 *   delete:
 *     summary: Delete a variant
 *     tags: [Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Success
 */
router.delete(
  '/:id',
  authenticate,
  authorize(['write:variants']),
  deleteValidation,
  validate,
  audit('DELETE_VARIANT'),
  controller.delete
);

export default router;
