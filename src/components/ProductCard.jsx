import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlistItem } from '../slices/wishlistSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { wishlistItems } = useSelector((state) => state.wishlist);
  const isLiked = wishlistItems.some((item) => item._id === product._id);

  const addToCartHandler = (e) => {
    e.preventDefault(); 
    dispatch(addToCart({ ...product, qty: 1 }));
    navigate('/cart');
  };

  const toggleWishlistHandler = (e) => {
    e.preventDefault();
    dispatch(toggleWishlistItem(product));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col h-full bg-white shadow-soft hover:shadow-elevated transition-all duration-500 rounded-none overflow-hidden"
    >
      <Link to={`/product/${product._id}`} className="relative aspect-[3/4] overflow-hidden bg-secondary/30 block">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        
        {/* Wishlist Icon */}
        <button 
          onClick={toggleWishlistHandler}
          className={`absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full transition-all duration-300 translate-y-2 group-hover:translate-y-0 ${isLiked ? 'text-red-500 opacity-100' : 'text-text-secondary hover:text-red-500 hover:bg-white opacity-0 group-hover:opacity-100'}`}
        >
          <Heart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add Button overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out opacity-0 group-hover:opacity-100">
           <button 
             onClick={addToCartHandler}
             disabled={product.countInStock === 0}
             className="w-full bg-primary/95 backdrop-blur-sm text-white py-3 font-display uppercase tracking-wider text-xs font-semibold hover:bg-primary transition-colors disabled:opacity-50 flex items-center justify-center space-x-2 shadow-lg"
           >
             <ShoppingBag className="w-4 h-4" />
             <span>{product.countInStock === 0 ? 'SOLD OUT' : 'QUICK ADD'}</span>
           </button>
        </div>

        {product.countInStock === 0 && (
          <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-display font-semibold uppercase tracking-widest px-3 py-1">
            Sold Out
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-grow text-center">
        <span className="text-[10px] font-medium text-text-secondary uppercase tracking-widest mb-2">{product.category}</span>
        
        <Link to={`/product/${product._id}`} className="block mb-1">
          <h3 className="font-display font-semibold text-lg text-primary-900 line-clamp-1 group-hover:text-accent-dark transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-center text-accent-dark mb-3 space-x-1">
          <Star className="w-3 h-3 fill-current" />
          <span className="text-[10px] font-medium">{product.rating} ({product.numReviews})</span>
        </div>

        <div className="mt-auto pt-4 border-t border-secondary/50">
          <span className="text-sm font-sans font-medium text-primary-900">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
