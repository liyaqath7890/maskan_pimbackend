import { Router } from 'express';
import controller from './bundle.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './bundle.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/bundles:
 *   get:
 *     summary: Retrieve all bundles
 *     tags: [Bundles]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:bundles']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/bundles/{id}:
 *   get:
 *     summary: Retrieve a single bundle
 *     tags: [Bundles]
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
  authorize(['read:bundles']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/bundles:
 *   post:
 *     summary: Create a bundle
 *     tags: [Bundles]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:bundles']),
  createValidation,
  validate,
  audit('CREATE_BUNDLE'),
  controller.create
);

/**
 * @swagger
 * /api/v1/bundles/{id}:
 *   put:
 *     summary: Update a bundle
 *     tags: [Bundles]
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
  authorize(['write:bundles']),
  updateValidation,
  validate,
  audit('UPDATE_BUNDLE'),
  controller.update
);

/**
 * @swagger
 * /api/v1/bundles/{id}:
 *   delete:
 *     summary: Delete a bundle
 *     tags: [Bundles]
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
  authorize(['write:bundles']),
  deleteValidation,
  validate,
  audit('DELETE_BUNDLE'),
  controller.delete
);

export default router;
