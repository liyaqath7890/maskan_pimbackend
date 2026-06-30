import { Router } from 'express';
import controller from './configurableProduct.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './configurableProduct.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/configurableProducts:
 *   get:
 *     summary: Retrieve all configurableProducts
 *     tags: [ConfigurableProducts]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:configurableProducts']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/configurableProducts/{id}:
 *   get:
 *     summary: Retrieve a single configurableProduct
 *     tags: [ConfigurableProducts]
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
  authorize(['read:configurableProducts']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/configurableProducts:
 *   post:
 *     summary: Create a configurableProduct
 *     tags: [ConfigurableProducts]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:configurableProducts']),
  createValidation,
  validate,
  audit('CREATE_CONFIGURABLEPRODUCT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/configurableProducts/{id}:
 *   put:
 *     summary: Update a configurableProduct
 *     tags: [ConfigurableProducts]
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
  authorize(['write:configurableProducts']),
  updateValidation,
  validate,
  audit('UPDATE_CONFIGURABLEPRODUCT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/configurableProducts/{id}:
 *   delete:
 *     summary: Delete a configurableProduct
 *     tags: [ConfigurableProducts]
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
  authorize(['write:configurableProducts']),
  deleteValidation,
  validate,
  audit('DELETE_CONFIGURABLEPRODUCT'),
  controller.delete
);

export default router;
