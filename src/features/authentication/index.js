import { Router } from 'express';
import authRouter from './auth/auth.routes.js';
import rolesRouter from './access/role.routes.js';
import usersRouter from './users/user.routes.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/roles', rolesRouter);
router.use('/users', usersRouter);

export default router;
