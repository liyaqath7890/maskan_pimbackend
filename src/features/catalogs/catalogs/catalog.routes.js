import { Router } from 'express';
import controller from './catalog.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './catalog.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/catalogs:
 *   get:
 *     summary: Retrieve all catalogs
 *     tags: [Catalogs]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:catalogs']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/catalogs/{id}:
 *   get:
 *     summary: Retrieve a single catalog
 *     tags: [Catalogs]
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
  authorize(['read:catalogs']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/catalogs:
 *   post:
 *     summary: Create a catalog
 *     tags: [Catalogs]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:catalogs']),
  createValidation,
  validate,
  audit('CREATE_CATALOG'),
  controller.create
);

/**
 * @swagger
 * /api/v1/catalogs/{id}:
 *   put:
 *     summary: Update a catalog
 *     tags: [Catalogs]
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
  authorize(['write:catalogs']),
  updateValidation,
  validate,
  audit('UPDATE_CATALOG'),
  controller.update
);

/**
 * @swagger
 * /api/v1/catalogs/{id}:
 *   delete:
 *     summary: Delete a catalog
 *     tags: [Catalogs]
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
  authorize(['write:catalogs']),
  deleteValidation,
  validate,
  audit('DELETE_CATALOG'),
  controller.delete
);

export default router;
