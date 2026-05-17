import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-900 uppercase tracking-widest">Shopping Bag</h1>
        <div className="h-0.5 w-16 bg-accent mt-6 mx-auto"></div>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-24 bg-secondary/20 border border-secondary">
          <div className="flex justify-center mb-6">
            <ShoppingBag className="w-16 h-16 text-text-secondary opacity-50" />
          </div>
          <h2 className="text-2xl font-display uppercase tracking-widest text-primary-900 mb-4">Your bag is empty</h2>
          <p className="text-text-secondary font-sans mb-10">Discover our latest collection and find something you love.</p>
          <Link to="/products" className="btn-primary inline-flex">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Cart Items */}
          <div className="lg:col-span-2">
             <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-secondary/50 text-xs font-display font-semibold uppercase tracking-widest text-text-secondary">
               <div className="col-span-6">Product</div>
               <div className="col-span-3 text-center">Quantity</div>
               <div className="col-span-3 text-right">Total</div>
             </div>
             
             <div className="mt-8 space-y-8">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item._id} 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
                      className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center pb-8 border-b border-secondary/30"
                    >
                      <div className="col-span-6 flex w-full gap-6">
                        <Link to={`/product/${item._id}`} className="w-24 h-32 flex-shrink-0 bg-secondary/30">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500" />
                        </Link>
                        <div className="flex flex-col justify-center">
                          <span className="text-[10px] text-text-secondary uppercase tracking-widest mb-1">{item.category}</span>
                          <Link to={`/product/${item._id}`} className="font-display font-semibold text-primary-900 uppercase tracking-wider mb-2 hover:text-accent-dark transition-colors">
                            {item.name}
                          </Link>
                          <p className="text-sm font-sans text-primary-900">${item.price.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="col-span-3 flex justify-center w-full md:w-auto mt-4 md:mt-0">
                        <div className="flex items-center border border-secondary">
                          <button 
                            onClick={() => addToCartHandler(item, Math.max(1, item.qty - 1))}
                            className="p-3 text-text-secondary hover:text-primary-900 transition-colors"
                          ><Minus className="w-3 h-3"/></button>
                          <span className="w-8 text-center font-sans font-medium text-primary-900 text-sm">{item.qty}</span>
                          <button 
                            onClick={() => addToCartHandler(item, Math.min(item.countInStock, item.qty + 1))}
                            className="p-3 text-text-secondary hover:text-primary-900 transition-colors"
                          ><Plus className="w-3 h-3"/></button>
                        </div>
                      </div>

                      <div className="col-span-3 flex justify-between md:justify-end items-center w-full md:w-auto mt-4 md:mt-0">
                         <p className="md:hidden text-xs font-display uppercase tracking-widest text-text-secondary">Total:</p>
                         <div className="flex items-center gap-6">
                           <p className="text-lg font-sans font-medium text-primary-900">${(item.price * item.qty).toFixed(2)}</p>
                           <button 
                             onClick={() => removeFromCartHandler(item._id)}
                             className="text-text-secondary hover:text-red-500 transition-colors p-2"
                             aria-label="Remove item"
                           >
                             <Trash2 className="w-5 h-5" />
                           </button>
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
             </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/10 border border-secondary p-8 sticky top-32">
              <h2 className="text-xl font-display font-semibold text-primary-900 uppercase tracking-widest mb-8">Order Summary</h2>
              
              <div className="space-y-6 font-sans text-sm">
                <div className="flex justify-between items-center border-b border-secondary/50 pb-4">
                  <span className="text-text-secondary uppercase tracking-widest font-display text-xs">Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                  <span className="text-primary-900 font-medium">${cart.itemsPrice}</span>
                </div>
                
                <div className="flex justify-between items-center border-b border-secondary/50 pb-4">
                  <span className="text-text-secondary uppercase tracking-widest font-display text-xs">Shipping</span>
                  <span className="text-primary-900 font-medium">
                    {cart.shippingPrice === "0.00" ? 'COMPLIMENTARY' : `$${cart.shippingPrice}`}
                  </span>
                </div>
                
                <div className="flex justify-between items-center border-b border-secondary/50 pb-4">
                  <span className="text-text-secondary uppercase tracking-widest font-display text-xs">Tax</span>
                  <span className="text-primary-900 font-medium">${cart.taxPrice}</span>
                </div>
                
                <div className="flex justify-between items-end pt-4">
                  <span className="text-primary-900 uppercase tracking-widest font-display font-semibold">Total</span>
                  <span className="text-2xl font-sans font-semibold text-primary-900">${cart.totalPrice}</span>
                </div>
              </div>

              <button
                onClick={checkoutHandler}
                className="w-full btn-primary py-4 mt-10 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
