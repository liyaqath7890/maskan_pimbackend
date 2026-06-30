import { Router } from 'express';
import controller from './approval.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './approval.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/approvals:
 *   get:
 *     summary: Retrieve all approvals
 *     tags: [Approvals]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:approvals']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/approvals/{id}:
 *   get:
 *     summary: Retrieve a single approval
 *     tags: [Approvals]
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
  authorize(['read:approvals']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/approvals:
 *   post:
 *     summary: Create a approval
 *     tags: [Approvals]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:approvals']),
  createValidation,
  validate,
  audit('CREATE_APPROVAL'),
  controller.create
);

/**
 * @swagger
 * /api/v1/approvals/{id}:
 *   put:
 *     summary: Update a approval
 *     tags: [Approvals]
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
  authorize(['write:approvals']),
  updateValidation,
  validate,
  audit('UPDATE_APPROVAL'),
  controller.update
);

/**
 * @swagger
 * /api/v1/approvals/{id}:
 *   delete:
 *     summary: Delete a approval
 *     tags: [Approvals]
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
  authorize(['write:approvals']),
  deleteValidation,
  validate,
  audit('DELETE_APPROVAL'),
  controller.delete
);

export default router;
