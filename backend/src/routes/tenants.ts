import express from 'express';
import { upgradeSubscription } from '../controllers/tenantController';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/:slug/upgrade', isAuthenticated, isAdmin, upgradeSubscription);

export default router;