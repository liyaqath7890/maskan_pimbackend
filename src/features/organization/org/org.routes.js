import { Router } from 'express';
import controller from './org.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './org.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/orgs:
 *   get:
 *     summary: Retrieve all orgs
 *     tags: [Orgs]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:orgs']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/orgs/{id}:
 *   get:
 *     summary: Retrieve a single org
 *     tags: [Orgs]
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
  authorize(['read:orgs']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/orgs:
 *   post:
 *     summary: Create a org
 *     tags: [Orgs]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:orgs']),
  createValidation,
  validate,
  audit('CREATE_ORG'),
  controller.create
);

/**
 * @swagger
 * /api/v1/orgs/{id}:
 *   put:
 *     summary: Update a org
 *     tags: [Orgs]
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
  authorize(['write:orgs']),
  updateValidation,
  validate,
  audit('UPDATE_ORG'),
  controller.update
);

/**
 * @swagger
 * /api/v1/orgs/{id}:
 *   delete:
 *     summary: Delete a org
 *     tags: [Orgs]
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
  authorize(['write:orgs']),
  deleteValidation,
  validate,
  audit('DELETE_ORG'),
  controller.delete
);

export default router;
