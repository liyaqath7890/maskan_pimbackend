import { Router } from 'express';
import controller from './categorie.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './categorie.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/categories:
 *   get:
 *     summary: Retrieve all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:categories']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   get:
 *     summary: Retrieve a single categorie
 *     tags: [Categories]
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
  authorize(['read:categories']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/categories:
 *   post:
 *     summary: Create a categorie
 *     tags: [Categories]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:categories']),
  createValidation,
  validate,
  audit('CREATE_CATEGORIE'),
  controller.create
);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   put:
 *     summary: Update a categorie
 *     tags: [Categories]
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
  authorize(['write:categories']),
  updateValidation,
  validate,
  audit('UPDATE_CATEGORIE'),
  controller.update
);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   delete:
 *     summary: Delete a categorie
 *     tags: [Categories]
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
  authorize(['write:categories']),
  deleteValidation,
  validate,
  audit('DELETE_CATEGORIE'),
  controller.delete
);

export default router;
