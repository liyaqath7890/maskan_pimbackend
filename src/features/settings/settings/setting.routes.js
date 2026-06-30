import { Router } from 'express';
import controller from './setting.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './setting.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/settings:
 *   get:
 *     summary: Retrieve all settings
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:settings']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/settings/{id}:
 *   get:
 *     summary: Retrieve a single setting
 *     tags: [Settings]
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
  authorize(['read:settings']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/settings:
 *   post:
 *     summary: Create a setting
 *     tags: [Settings]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:settings']),
  createValidation,
  validate,
  audit('CREATE_SETTING'),
  controller.create
);

/**
 * @swagger
 * /api/v1/settings/{id}:
 *   put:
 *     summary: Update a setting
 *     tags: [Settings]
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
  authorize(['write:settings']),
  updateValidation,
  validate,
  audit('UPDATE_SETTING'),
  controller.update
);

/**
 * @swagger
 * /api/v1/settings/{id}:
 *   delete:
 *     summary: Delete a setting
 *     tags: [Settings]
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
  authorize(['write:settings']),
  deleteValidation,
  validate,
  audit('DELETE_SETTING'),
  controller.delete
);

export default router;
