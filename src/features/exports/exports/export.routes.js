import { Router } from 'express';
import controller from './export.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './export.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/exports:
 *   get:
 *     summary: Retrieve all exports
 *     tags: [Exports]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:exports']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/exports/{id}:
 *   get:
 *     summary: Retrieve a single export
 *     tags: [Exports]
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
  authorize(['read:exports']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/exports:
 *   post:
 *     summary: Create a export
 *     tags: [Exports]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:exports']),
  createValidation,
  validate,
  audit('CREATE_EXPORT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/exports/{id}:
 *   put:
 *     summary: Update a export
 *     tags: [Exports]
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
  authorize(['write:exports']),
  updateValidation,
  validate,
  audit('UPDATE_EXPORT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/exports/{id}:
 *   delete:
 *     summary: Delete a export
 *     tags: [Exports]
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
  authorize(['write:exports']),
  deleteValidation,
  validate,
  audit('DELETE_EXPORT'),
  controller.delete
);

export default router;
