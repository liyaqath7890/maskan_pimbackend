import { Router } from 'express';
import controller from './pricing.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './pricing.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/pricings:
 *   get:
 *     summary: Retrieve all pricings
 *     tags: [Pricings]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:pricings']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/pricings/{id}:
 *   get:
 *     summary: Retrieve a single pricing
 *     tags: [Pricings]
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
  authorize(['read:pricings']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/pricings:
 *   post:
 *     summary: Create a pricing
 *     tags: [Pricings]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:pricings']),
  createValidation,
  validate,
  audit('CREATE_PRICING'),
  controller.create
);

/**
 * @swagger
 * /api/v1/pricings/{id}:
 *   put:
 *     summary: Update a pricing
 *     tags: [Pricings]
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
  authorize(['write:pricings']),
  updateValidation,
  validate,
  audit('UPDATE_PRICING'),
  controller.update
);

/**
 * @swagger
 * /api/v1/pricings/{id}:
 *   delete:
 *     summary: Delete a pricing
 *     tags: [Pricings]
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
  authorize(['write:pricings']),
  deleteValidation,
  validate,
  audit('DELETE_PRICING'),
  controller.delete
);

export default router;
