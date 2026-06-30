import { Router } from 'express';
import controller from './inventory.controller.js';
import { authenticate } from '../../../shared/middleware/auth.middleware.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';
import { authorize } from '../../../shared/middleware/permission.middleware.js';
import { audit } from '../../../shared/middleware/audit.middleware.js';
import { 
  createValidation, 
  updateValidation, 
  deleteValidation, 
  getByIdValidation 
} from './inventory.validation.js';

const router = Router();

/**
 * @swagger
 * /api/v1/inventorys:
 *   get:
 *     summary: Retrieve all inventorys
 *     tags: [Inventorys]
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  '/',
  authenticate,
  authorize(['read:inventorys']),
  controller.getAll
);

/**
 * @swagger
 * /api/v1/inventorys/{id}:
 *   get:
 *     summary: Retrieve a single inventory
 *     tags: [Inventorys]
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
  authorize(['read:inventorys']),
  getByIdValidation,
  validate,
  controller.getById
);

/**
 * @swagger
 * /api/v1/inventorys:
 *   post:
 *     summary: Create a inventory
 *     tags: [Inventorys]
 *     responses:
 *       201:
 *         description: Success
 */
router.post(
  '/',
  authenticate,
  authorize(['write:inventorys']),
  createValidation,
  validate,
  audit('CREATE_INVENTORY'),
  controller.create
);

/**
 * @swagger
 * /api/v1/inventorys/{id}:
 *   put:
 *     summary: Update a inventory
 *     tags: [Inventorys]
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
  authorize(['write:inventorys']),
  updateValidation,
  validate,
  audit('UPDATE_INVENTORY'),
  controller.update
);

/**
 * @swagger
 * /api/v1/inventorys/{id}:
 *   delete:
 *     summary: Delete a inventory
 *     tags: [Inventorys]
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
  authorize(['write:inventorys']),
  deleteValidation,
  validate,
  audit('DELETE_INVENTORY'),
  controller.delete
);

export default router;
