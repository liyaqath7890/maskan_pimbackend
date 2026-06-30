import { Router } from 'express';
import controller from './integration.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './integration.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/integrations:
 *   get:
 *     summary: Retrieve all integrations
 *     tags: [Integrations]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:integrations']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/integrations/{id}:
 *   get:
 *     summary: Retrieve a single integration
 *     tags: [Integrations]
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
  authorize(['read:integrations']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/integrations:
 *   post:
 *     summary: Create a integration
 *     tags: [Integrations]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:integrations']),
  createValidation,
  validate,
  audit('CREATE_INTEGRATION'),
  controller.create
);

/**
 * @swagger
 * /api/v1/integrations/{id}:
 *   put:
 *     summary: Update a integration
 *     tags: [Integrations]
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
  authorize(['write:integrations']),
  updateValidation,
  validate,
  audit('UPDATE_INTEGRATION'),
  controller.update
);

/**
 * @swagger
 * /api/v1/integrations/{id}:
 *   delete:
 *     summary: Delete a integration
 *     tags: [Integrations]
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
  authorize(['write:integrations']),
  deleteValidation,
  validate,
  audit('DELETE_INTEGRATION'),
  controller.delete
);

export default router;
