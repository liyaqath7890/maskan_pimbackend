import { Router } from 'express';
import controller from './publishing.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './publishing.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/publishings:
 *   get:
 *     summary: Retrieve all publishings
 *     tags: [Publishings]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:publishings']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/publishings/{id}:
 *   get:
 *     summary: Retrieve a single publishing
 *     tags: [Publishings]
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
  authorize(['read:publishings']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/publishings:
 *   post:
 *     summary: Create a publishing
 *     tags: [Publishings]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:publishings']),
  createValidation,
  validate,
  audit('CREATE_PUBLISHING'),
  controller.create
);

/**
 * @swagger
 * /api/v1/publishings/{id}:
 *   put:
 *     summary: Update a publishing
 *     tags: [Publishings]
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
  authorize(['write:publishings']),
  updateValidation,
  validate,
  audit('UPDATE_PUBLISHING'),
  controller.update
);

/**
 * @swagger
 * /api/v1/publishings/{id}:
 *   delete:
 *     summary: Delete a publishing
 *     tags: [Publishings]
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
  authorize(['write:publishings']),
  deleteValidation,
  validate,
  audit('DELETE_PUBLISHING'),
  controller.delete
);

export default router;
