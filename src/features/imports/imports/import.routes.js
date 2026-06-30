import { Router } from 'express';
import controller from './import.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './import.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/imports:
 *   get:
 *     summary: Retrieve all imports
 *     tags: [Imports]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:imports']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/imports/{id}:
 *   get:
 *     summary: Retrieve a single import
 *     tags: [Imports]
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
  authorize(['read:imports']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/imports:
 *   post:
 *     summary: Create a import
 *     tags: [Imports]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:imports']),
  createValidation,
  validate,
  audit('CREATE_IMPORT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/imports/{id}:
 *   put:
 *     summary: Update a import
 *     tags: [Imports]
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
  authorize(['write:imports']),
  updateValidation,
  validate,
  audit('UPDATE_IMPORT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/imports/{id}:
 *   delete:
 *     summary: Delete a import
 *     tags: [Imports]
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
  authorize(['write:imports']),
  deleteValidation,
  validate,
  audit('DELETE_IMPORT'),
  controller.delete
);

export default router;
