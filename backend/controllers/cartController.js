import asyncHandler from 'express-async-handler';
import Cart from '../models/cartModel.js';

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = asyncHandler(async (req, res) => {
  const { product, name, image, price, countInStock, qty } = req.body;

  if (process.env.USE_MOCK_DATA === 'true') {
    return res.json({ message: 'Item added to cart (Mock)' });
  }

  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    const existItem = cart.cartItems.find((x) => x.product.toString() === product);

    if (existItem) {
      existItem.qty = qty;
    } else {
      cart.cartItems.push({ product, name, image, price, countInStock, qty });
    }

    await cart.save();
    res.json(cart);
  } else {
    const newCart = await Cart.create({
      user: req.user._id,
      cartItems: [{ product, name, image, price, countInStock, qty }],
    });
    res.status(201).json(newCart);
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove
// @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  if (process.env.USE_MOCK_DATA === 'true') {
    return res.json({ message: 'Item removed from cart (Mock)' });
  }

  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.cartItems = cart.cartItems.filter((x) => x.product.toString() !== productId);
    await cart.save();
    res.json(cart);
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
// @access  Private
const updateCart = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;

  if (process.env.USE_MOCK_DATA === 'true') {
    return res.json({ message: 'Cart updated (Mock)' });
  }

  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    const existItem = cart.cartItems.find((x) => x.product.toString() === productId);

    if (existItem) {
      existItem.qty = qty;
      await cart.save();
      res.json(cart);
    } else {
      res.status(404);
      throw new Error('Item not found in cart');
    }
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

export { addToCart, removeFromCart, updateCart };
