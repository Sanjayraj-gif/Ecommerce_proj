import express from 'express';
const router = express.Router();
import { getAdminUsers, getAdminAnalytics } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/users').get(protect, admin, getAdminUsers);
router.route('/analytics').get(protect, admin, getAdminAnalytics);

export default router;
