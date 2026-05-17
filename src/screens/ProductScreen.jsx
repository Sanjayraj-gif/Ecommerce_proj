import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { listProductDetails } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { ShoppingBag, ArrowLeft, Star, Shield, Truck, RotateCcw, Plus, Minus, Check } from 'lucide-react';

const ProductScreen = () => {
  const [qty, setQty] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [addedToCart, setAddedToCart] = useState(false);
  
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, product } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(listProductDetails(id));
    setAddedToCart(false);
  }, [dispatch, id]);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    setAddedToCart(true);
    setTimeout(() => {
      navigate('/cart');
    }, 800); // Wait for animation
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-text-secondary hover:text-primary-900 transition-colors font-display text-sm tracking-widest uppercase mb-12 group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      {loading ? (
        <div className="flex justify-center py-32"><Loader /></div>
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <div 
              className="relative aspect-[3/4] bg-secondary/30 overflow-hidden cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className={`w-full h-full object-cover transition-all duration-300 ${isZoomed ? 'opacity-0' : 'opacity-100'}`} 
              />
              {/* Zoom Layer */}
              <div 
                className={`absolute inset-0 bg-no-repeat transition-opacity duration-300 ${isZoomed ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                style={{
                  backgroundImage: `url(${product.image})`,
                  backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
                  backgroundSize: '200%' // Zoom level
                }}
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
               <span className="text-text-secondary font-display font-medium uppercase tracking-[0.2em] text-xs">{product.category}</span>
               <h1 className="text-3xl md:text-5xl font-display font-semibold text-primary-900 mt-4 mb-6 leading-tight">
                 {product.name}
               </h1>
               <div className="flex items-center space-x-4 mb-8">
                 <div className="flex items-center text-accent-dark">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                   ))}
                   <span className="ml-2 font-medium text-primary-900 text-sm">{product.rating}</span>
                 </div>
                 <span className="text-secondary">|</span>
                 <span className="text-text-secondary text-sm">{product.numReviews} Reviews</span>
               </div>
               
               <p className="text-primary-900 text-2xl font-sans font-medium mb-8">
                 ${product.price?.toFixed(2)}
               </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="border-t border-secondary/50 pt-8 mb-8">
              <p className="text-text-secondary leading-relaxed font-sans text-sm md:text-base mb-8">
                {product.description}
              </p>

              <div className="flex items-center justify-between mb-8">
                {product.countInStock > 0 ? (
                  <span className="text-green-600 uppercase tracking-widest text-xs font-semibold font-display">
                    In Stock
                  </span>
                ) : (
                  <span className="text-red-500 uppercase tracking-widest text-xs font-semibold font-display">
                    Out of Stock
                  </span>
                )}
              </div>

              {product.countInStock > 0 && (
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-secondary w-full sm:w-auto">
                    <button 
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="p-4 text-text-secondary hover:text-primary-900 transition-colors"
                    ><Minus className="w-4 h-4"/></button>
                    <span className="w-12 text-center font-sans font-medium text-primary-900">{qty}</span>
                    <button 
                      onClick={() => setQty(q => Math.min(product.countInStock, q + 1))}
                      className="p-4 text-text-secondary hover:text-primary-900 transition-colors"
                    ><Plus className="w-4 h-4"/></button>
                  </div>
                  
                  {/* Add to Cart Button */}
                  <button 
                    onClick={addToCartHandler}
                    disabled={addedToCart}
                    className={`flex-1 w-full py-4 px-8 font-display uppercase tracking-widest text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                      addedToCart 
                        ? 'bg-green-600 text-white' 
                        : 'bg-primary-900 text-white hover:bg-primary'
                    }`}
                  >
                    {addedToCart ? (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center">
                        <Check className="w-5 h-5 mr-2" /> Added
                      </motion.div>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              )}
              
              {/* Trust badges */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-secondary/50">
                <div className="flex flex-col items-center justify-center text-center space-y-2">
                  <Truck className="w-6 h-6 text-accent-dark" />
                  <span className="text-xs font-display uppercase tracking-wider text-text-secondary">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center space-y-2">
                  <Shield className="w-6 h-6 text-accent-dark" />
                  <span className="text-xs font-display uppercase tracking-wider text-text-secondary">1 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center space-y-2">
                  <RotateCcw className="w-6 h-6 text-accent-dark" />
                  <span className="text-xs font-display uppercase tracking-wider text-text-secondary">30 Days Return</span>
                </div>
              </div>
              
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductScreen;
