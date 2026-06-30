import { Router } from 'express';
import controller from './auditLog.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './auditLog.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/auditLogs:
 *   get:
 *     summary: Retrieve all auditLogs
 *     tags: [AuditLogs]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:auditLogs']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/auditLogs/{id}:
 *   get:
 *     summary: Retrieve a single auditLog
 *     tags: [AuditLogs]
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
  authorize(['read:auditLogs']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/auditLogs:
 *   post:
 *     summary: Create a auditLog
 *     tags: [AuditLogs]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:auditLogs']),
  createValidation,
  validate,
  audit('CREATE_AUDITLOG'),
  controller.create
);

/**
 * @swagger
 * /api/v1/auditLogs/{id}:
 *   put:
 *     summary: Update a auditLog
 *     tags: [AuditLogs]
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
  authorize(['write:auditLogs']),
  updateValidation,
  validate,
  audit('UPDATE_AUDITLOG'),
  controller.update
);

/**
 * @swagger
 * /api/v1/auditLogs/{id}:
 *   delete:
 *     summary: Delete a auditLog
 *     tags: [AuditLogs]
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
  authorize(['write:auditLogs']),
  deleteValidation,
  validate,
  audit('DELETE_AUDITLOG'),
  controller.delete
);

export default router;
