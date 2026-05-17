import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { removeFromWishlist, clearWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';

const WishlistScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { wishlistItems } = useSelector((state) => state.wishlist);

  const removeFromWishlistHandler = (id) => {
    dispatch(removeFromWishlist(id));
  };

  const addToCartHandler = (item) => {
    dispatch(addToCart({ ...item, qty: 1 }));
    navigate('/cart');
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 py-16">
      <div className="text-center mb-16 flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-900 uppercase tracking-widest flex items-center justify-center gap-4">
          <Heart className="w-10 h-10 text-red-500 fill-current" /> Liked Items
        </h1>
        <div className="h-0.5 w-16 bg-accent mt-6 mx-auto"></div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-24 bg-secondary/20 border border-secondary">
          <div className="flex justify-center mb-6">
            <Heart className="w-16 h-16 text-text-secondary opacity-50" />
          </div>
          <h2 className="text-2xl font-display uppercase tracking-widest text-primary-900 mb-4">Your wishlist is empty</h2>
          <p className="text-text-secondary font-sans mb-10">Save items you love to your wishlist to review them later.</p>
          <Link to="/products" className="btn-primary inline-flex">
            Discover Collection
          </Link>
        </div>
      ) : (
        <div>
          <div className="flex justify-end mb-6">
            <button 
              onClick={() => dispatch(clearWishlist())}
              className="text-xs font-display font-semibold uppercase tracking-widest text-text-secondary hover:text-red-500 transition-colors"
            >
              Clear All
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {wishlistItems.map((item) => (
                <motion.div 
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white shadow-soft hover:shadow-elevated transition-all duration-300 relative group flex flex-col h-full"
                >
                  <Link to={`/product/${item._id}`} className="relative aspect-[3/4] overflow-hidden bg-secondary/30 block">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    
                    {/* Remove button */}
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        removeFromWishlistHandler(item._id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/80 rounded-full text-text-secondary hover:text-red-500 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </Link>

                  <div className="p-5 flex flex-col flex-grow text-center">
                    <span className="text-[10px] font-medium text-text-secondary uppercase tracking-widest mb-2">{item.category}</span>
                    <Link to={`/product/${item._id}`} className="block mb-2">
                      <h3 className="font-display font-semibold text-lg text-primary-900 line-clamp-1 group-hover:text-accent-dark transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <div className="mt-auto pt-4 border-t border-secondary/50 flex flex-col items-center gap-4">
                      <span className="text-sm font-sans font-medium text-primary-900">${item.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCartHandler(item)}
                        className="btn-outline w-full text-xs py-2"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};

export default WishlistScreen;
