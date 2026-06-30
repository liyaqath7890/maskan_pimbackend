import { Router } from 'express';
import controller from './media.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './media.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/medias:
 *   get:
 *     summary: Retrieve all medias
 *     tags: [Medias]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:medias']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/medias/{id}:
 *   get:
 *     summary: Retrieve a single media
 *     tags: [Medias]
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
  authorize(['read:medias']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/medias:
 *   post:
 *     summary: Create a media
 *     tags: [Medias]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:medias']),
  createValidation,
  validate,
  audit('CREATE_MEDIA'),
  controller.create
);

/**
 * @swagger
 * /api/v1/medias/{id}:
 *   put:
 *     summary: Update a media
 *     tags: [Medias]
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
  authorize(['write:medias']),
  updateValidation,
  validate,
  audit('UPDATE_MEDIA'),
  controller.update
);

/**
 * @swagger
 * /api/v1/medias/{id}:
 *   delete:
 *     summary: Delete a media
 *     tags: [Medias]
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
  authorize(['write:medias']),
  deleteValidation,
  validate,
  audit('DELETE_MEDIA'),
  controller.delete
);

export default router;
