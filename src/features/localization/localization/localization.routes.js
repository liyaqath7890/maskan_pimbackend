import { Router } from 'express';
import controller from './localization.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './localization.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/localizations:
 *   get:
 *     summary: Retrieve all localizations
 *     tags: [Localizations]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:localizations']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/localizations/{id}:
 *   get:
 *     summary: Retrieve a single localization
 *     tags: [Localizations]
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
  authorize(['read:localizations']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/localizations:
 *   post:
 *     summary: Create a localization
 *     tags: [Localizations]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:localizations']),
  createValidation,
  validate,
  audit('CREATE_LOCALIZATION'),
  controller.create
);

/**
 * @swagger
 * /api/v1/localizations/{id}:
 *   put:
 *     summary: Update a localization
 *     tags: [Localizations]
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
  authorize(['write:localizations']),
  updateValidation,
  validate,
  audit('UPDATE_LOCALIZATION'),
  controller.update
);

/**
 * @swagger
 * /api/v1/localizations/{id}:
 *   delete:
 *     summary: Delete a localization
 *     tags: [Localizations]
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
  authorize(['write:localizations']),
  deleteValidation,
  validate,
  audit('DELETE_LOCALIZATION'),
  controller.delete
);

export default router;
