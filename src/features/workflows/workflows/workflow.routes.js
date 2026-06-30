import { Router } from 'express';
import controller from './workflow.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './workflow.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/workflows:
 *   get:
 *     summary: Retrieve all workflows
 *     tags: [Workflows]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:workflows']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/workflows/{id}:
 *   get:
 *     summary: Retrieve a single workflow
 *     tags: [Workflows]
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
  authorize(['read:workflows']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/workflows:
 *   post:
 *     summary: Create a workflow
 *     tags: [Workflows]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:workflows']),
  createValidation,
  validate,
  audit('CREATE_WORKFLOW'),
  controller.create
);

/**
 * @swagger
 * /api/v1/workflows/{id}:
 *   put:
 *     summary: Update a workflow
 *     tags: [Workflows]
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
  authorize(['write:workflows']),
  updateValidation,
  validate,
  audit('UPDATE_WORKFLOW'),
  controller.update
);

/**
 * @swagger
 * /api/v1/workflows/{id}:
 *   delete:
 *     summary: Delete a workflow
 *     tags: [Workflows]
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
  authorize(['write:workflows']),
  deleteValidation,
  validate,
  audit('DELETE_WORKFLOW'),
  controller.delete
);

export default router;
