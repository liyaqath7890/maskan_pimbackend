import { Router } from 'express';
import channelsRouter from './channels/channel.routes.js';

const router = Router();

router.use('/channels', channelsRouter);

export default router;
