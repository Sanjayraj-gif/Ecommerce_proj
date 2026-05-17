import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// @desc    Get all users for admin
// @route   GET /api/admin/users
// @access  Private/Admin
const getAdminUsers = asyncHandler(async (req, res) => {
  if (process.env.USE_MOCK_DATA === 'true') {
    return res.json([
      { _id: '1', name: 'Admin User', email: 'admin@example.com', isAdmin: true, createdAt: new Date() },
      { _id: '2', name: 'John Doe', email: 'john@example.com', isAdmin: false, createdAt: new Date() },
    ]);
  }
  const users = await User.find({});
  res.json(users);
});

// @desc    Get admin analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getAdminAnalytics = asyncHandler(async (req, res) => {
  if (process.env.USE_MOCK_DATA === 'true') {
    return res.json({
      totalSales: 15420.50,
      totalOrders: 42,
      totalUsers: 15,
      recentOrders: [
        { _id: '1', totalPrice: 249.99, isPaid: true, createdAt: new Date() },
        { _id: '2', totalPrice: 99.99, isPaid: false, createdAt: new Date() },
      ],
      salesByDate: [
        { date: '2023-10-01', total: 1200 },
        { date: '2023-10-02', total: 1500 },
        { date: '2023-10-03', total: 800 },
      ]
    });
  }

  const totalSales = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } }
  ]);

  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();
  const recentOrders = await Order.find({}).sort({ createdAt: -1 }).limit(5);

  res.json({
    totalSales: totalSales.length > 0 ? totalSales[0].total : 0,
    totalOrders,
    totalUsers,
    recentOrders
  });
});

export { getAdminUsers, getAdminAnalytics };
