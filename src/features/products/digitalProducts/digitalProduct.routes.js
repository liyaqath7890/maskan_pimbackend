import { Router } from 'express';
import controller from './digitalProduct.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './digitalProduct.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/digitalProducts:
 *   get:
 *     summary: Retrieve all digitalProducts
 *     tags: [DigitalProducts]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:digitalProducts']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/digitalProducts/{id}:
 *   get:
 *     summary: Retrieve a single digitalProduct
 *     tags: [DigitalProducts]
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
  authorize(['read:digitalProducts']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/digitalProducts:
 *   post:
 *     summary: Create a digitalProduct
 *     tags: [DigitalProducts]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:digitalProducts']),
  createValidation,
  validate,
  audit('CREATE_DIGITALPRODUCT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/digitalProducts/{id}:
 *   put:
 *     summary: Update a digitalProduct
 *     tags: [DigitalProducts]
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
  authorize(['write:digitalProducts']),
  updateValidation,
  validate,
  audit('UPDATE_DIGITALPRODUCT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/digitalProducts/{id}:
 *   delete:
 *     summary: Delete a digitalProduct
 *     tags: [DigitalProducts]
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
  authorize(['write:digitalProducts']),
  deleteValidation,
  validate,
  audit('DELETE_DIGITALPRODUCT'),
  controller.delete
);

export default router;
