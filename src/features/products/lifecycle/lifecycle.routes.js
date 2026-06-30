import { Router } from 'express';
import controller from './lifecycle.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './lifecycle.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/lifecycles:
 *   get:
 *     summary: Retrieve all lifecycles
 *     tags: [Lifecycles]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:lifecycles']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/lifecycles/{id}:
 *   get:
 *     summary: Retrieve a single lifecycle
 *     tags: [Lifecycles]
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
  authorize(['read:lifecycles']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/lifecycles:
 *   post:
 *     summary: Create a lifecycle
 *     tags: [Lifecycles]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:lifecycles']),
  createValidation,
  validate,
  audit('CREATE_LIFECYCLE'),
  controller.create
);

/**
 * @swagger
 * /api/v1/lifecycles/{id}:
 *   put:
 *     summary: Update a lifecycle
 *     tags: [Lifecycles]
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
  authorize(['write:lifecycles']),
  updateValidation,
  validate,
  audit('UPDATE_LIFECYCLE'),
  controller.update
);

/**
 * @swagger
 * /api/v1/lifecycles/{id}:
 *   delete:
 *     summary: Delete a lifecycle
 *     tags: [Lifecycles]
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
  authorize(['write:lifecycles']),
  deleteValidation,
  validate,
  audit('DELETE_LIFECYCLE'),
  controller.delete
);

export default router;
