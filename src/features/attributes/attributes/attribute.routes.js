import { Router } from 'express';
import controller from './attribute.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './attribute.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/attributes:
 *   get:
 *     summary: Retrieve all attributes
 *     tags: [Attributes]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:attributes']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/attributes/{id}:
 *   get:
 *     summary: Retrieve a single attribute
 *     tags: [Attributes]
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
  authorize(['read:attributes']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/attributes:
 *   post:
 *     summary: Create a attribute
 *     tags: [Attributes]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:attributes']),
  createValidation,
  validate,
  audit('CREATE_ATTRIBUTE'),
  controller.create
);

/**
 * @swagger
 * /api/v1/attributes/{id}:
 *   put:
 *     summary: Update a attribute
 *     tags: [Attributes]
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
  authorize(['write:attributes']),
  updateValidation,
  validate,
  audit('UPDATE_ATTRIBUTE'),
  controller.update
);

/**
 * @swagger
 * /api/v1/attributes/{id}:
 *   delete:
 *     summary: Delete a attribute
 *     tags: [Attributes]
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
  authorize(['write:attributes']),
  deleteValidation,
  validate,
  audit('DELETE_ATTRIBUTE'),
  controller.delete
);

export default router;
