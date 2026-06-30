import { Router } from 'express';
import controller from './channel.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './channel.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/channels:
 *   get:
 *     summary: Retrieve all channels
 *     tags: [Channels]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:channels']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/channels/{id}:
 *   get:
 *     summary: Retrieve a single channel
 *     tags: [Channels]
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
  authorize(['read:channels']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/channels:
 *   post:
 *     summary: Create a channel
 *     tags: [Channels]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:channels']),
  createValidation,
  validate,
  audit('CREATE_CHANNEL'),
  controller.create
);

/**
 * @swagger
 * /api/v1/channels/{id}:
 *   put:
 *     summary: Update a channel
 *     tags: [Channels]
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
  authorize(['write:channels']),
  updateValidation,
  validate,
  audit('UPDATE_CHANNEL'),
  controller.update
);

/**
 * @swagger
 * /api/v1/channels/{id}:
 *   delete:
 *     summary: Delete a channel
 *     tags: [Channels]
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
  authorize(['write:channels']),
  deleteValidation,
  validate,
  audit('DELETE_CHANNEL'),
  controller.delete
);

export default router;
