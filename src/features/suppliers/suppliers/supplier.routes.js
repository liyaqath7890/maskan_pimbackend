import { Router } from 'express';
import controller from './supplier.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './supplier.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/suppliers:
 *   get:
 *     summary: Retrieve all suppliers
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:suppliers']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/suppliers/{id}:
 *   get:
 *     summary: Retrieve a single supplier
 *     tags: [Suppliers]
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
  authorize(['read:suppliers']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/suppliers:
 *   post:
 *     summary: Create a supplier
 *     tags: [Suppliers]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:suppliers']),
  createValidation,
  validate,
  audit('CREATE_SUPPLIER'),
  controller.create
);

/**
 * @swagger
 * /api/v1/suppliers/{id}:
 *   put:
 *     summary: Update a supplier
 *     tags: [Suppliers]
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
  authorize(['write:suppliers']),
  updateValidation,
  validate,
  audit('UPDATE_SUPPLIER'),
  controller.update
);

/**
 * @swagger
 * /api/v1/suppliers/{id}:
 *   delete:
 *     summary: Delete a supplier
 *     tags: [Suppliers]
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
  authorize(['write:suppliers']),
  deleteValidation,
  validate,
  audit('DELETE_SUPPLIER'),
  controller.delete
);

export default router;
