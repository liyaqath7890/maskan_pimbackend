import { Router } from 'express';
import controller from './report.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './report.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/reports:
 *   get:
 *     summary: Retrieve all reports
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:reports']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/reports/{id}:
 *   get:
 *     summary: Retrieve a single report
 *     tags: [Reports]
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
  authorize(['read:reports']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/reports:
 *   post:
 *     summary: Create a report
 *     tags: [Reports]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:reports']),
  createValidation,
  validate,
  audit('CREATE_REPORT'),
  controller.create
);

/**
 * @swagger
 * /api/v1/reports/{id}:
 *   put:
 *     summary: Update a report
 *     tags: [Reports]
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
  authorize(['write:reports']),
  updateValidation,
  validate,
  audit('UPDATE_REPORT'),
  controller.update
);

/**
 * @swagger
 * /api/v1/reports/{id}:
 *   delete:
 *     summary: Delete a report
 *     tags: [Reports]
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
  authorize(['write:reports']),
  deleteValidation,
  validate,
  audit('DELETE_REPORT'),
  controller.delete
);

export default router;
