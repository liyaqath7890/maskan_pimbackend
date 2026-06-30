import { Router } from 'express';
import controller from './metric.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './metric.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/metrics:
 *   get:
 *     summary: Retrieve all metrics
 *     tags: [Metrics]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:metrics']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/metrics/{id}:
 *   get:
 *     summary: Retrieve a single metric
 *     tags: [Metrics]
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
  authorize(['read:metrics']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/metrics:
 *   post:
 *     summary: Create a metric
 *     tags: [Metrics]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:metrics']),
  createValidation,
  validate,
  audit('CREATE_METRIC'),
  controller.create
);

/**
 * @swagger
 * /api/v1/metrics/{id}:
 *   put:
 *     summary: Update a metric
 *     tags: [Metrics]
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
  authorize(['write:metrics']),
  updateValidation,
  validate,
  audit('UPDATE_METRIC'),
  controller.update
);

/**
 * @swagger
 * /api/v1/metrics/{id}:
 *   delete:
 *     summary: Delete a metric
 *     tags: [Metrics]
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
  authorize(['write:metrics']),
  deleteValidation,
  validate,
  audit('DELETE_METRIC'),
  controller.delete
);

export default router;
