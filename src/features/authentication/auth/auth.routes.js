import { Router } from 'express';
import controller from './auth.controller.js';
import { loginValidation, refreshTokenValidation } from './auth.validation.js';
import { validate } from '../../../shared/middleware/validation.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.post(
  '/login',
  loginValidation,
  validate,
  controller.login
);

/**
 * @swagger
 * /api/v1/auth/refresh-token:
 *   post:
 *     summary: Refresh JWT token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.post(
  '/refresh-token',
  refreshTokenValidation,
  validate,
  controller.refreshToken
);

router.post(
  '/accept-invite',
  controller.acceptInvite
);

router.post(
  '/forgot-password',
  controller.forgotPassword
);

router.post(
  '/reset-password',
  controller.resetPassword
);

export default router;
