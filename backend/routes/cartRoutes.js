import express from 'express';
const router = express.Router();
import { addToCart, removeFromCart, updateCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/add').post(protect, addToCart);
router.route('/remove').delete(protect, removeFromCart);
router.route('/update').put(protect, updateCart);

export default router;
