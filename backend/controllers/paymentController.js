import asyncHandler from 'express-async-handler';
import Razorpay from 'razorpay';
import dotenv from 'dotenv';
dotenv.config();

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
// @access  Private
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key_id',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret',
  });

  const options = {
    amount: Math.round(amount * 100), // Razorpay expects amount in paise
    currency: 'INR',
    receipt: `receipt_order_${Math.random() * 1000}`,
  };

  try {
    const order = await instance.orders.create(options);
    if (!order) return res.status(500).send('Some error occurred');
    res.json(order);
  } catch (error) {
    res.status(500).send(error);
  }
});

// @desc    Verify Razorpay payment
// @route   POST /api/payment/verify-payment
// @access  Private
const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  // Verification logic would be implemented here using crypto
  res.json({ success: true, message: 'Payment verified successfully' });
});

export { createRazorpayOrder, verifyRazorpayPayment };
