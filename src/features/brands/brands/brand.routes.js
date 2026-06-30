import { Router } from 'express';
import controller from './brand.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './brand.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/brands:
 *   get:
 *     summary: Retrieve all brands
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:brands']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/brands/{id}:
 *   get:
 *     summary: Retrieve a single brand
 *     tags: [Brands]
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
  authorize(['read:brands']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/brands:
 *   post:
 *     summary: Create a brand
 *     tags: [Brands]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:brands']),
  createValidation,
  validate,
  audit('CREATE_BRAND'),
  controller.create
);

/**
 * @swagger
 * /api/v1/brands/{id}:
 *   put:
 *     summary: Update a brand
 *     tags: [Brands]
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
  authorize(['write:brands']),
  updateValidation,
  validate,
  audit('UPDATE_BRAND'),
  controller.update
);

/**
 * @swagger
 * /api/v1/brands/{id}:
 *   delete:
 *     summary: Delete a brand
 *     tags: [Brands]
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
  authorize(['write:brands']),
  deleteValidation,
  validate,
  audit('DELETE_BRAND'),
  controller.delete
);

export default router;
