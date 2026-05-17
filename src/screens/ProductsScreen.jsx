import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { listProducts } from '../slices/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductsScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { keyword } = useParams();
  
  const { loading, error, products } = useSelector((state) => state.products);
  
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState(5000);

  useEffect(() => {
    // If the keyword is one of our categories from the HomeScreen, 
    // let's set it as the active category instead of a search term.
    const categories = ['Women', 'Men', 'Accessories', 'Beauty'];
    if (keyword && categories.includes(keyword)) {
       setActiveCategory(keyword);
       dispatch(listProducts({ keyword: '' }));
    } else {
       dispatch(listProducts({ keyword }));
       if(keyword) setActiveCategory('All');
    }
  }, [dispatch, keyword]);

  const categories = ['All', ...new Set(products?.map((p) => p.category) || [])];

  const filteredAndSortedProducts = useMemo(() => {
    if (!products) return [];
    
    let result = [...products];

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Filter by Price
    result = result.filter((p) => p.price <= priceRange);

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, activeCategory, sortBy, priceRange]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-900 uppercase tracking-widest">
          {keyword && !['Women', 'Men', 'Accessories', 'Beauty'].includes(keyword) ? `Search: ${keyword}` : 'The Collection'}
        </h1>
        <div className="h-0.5 w-16 bg-accent mt-6"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden w-full flex justify-between items-center border-b border-secondary pb-4">
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className="flex items-center space-x-2 text-primary-900 font-display font-medium uppercase text-sm tracking-wider"
           >
             <SlidersHorizontal className="w-4 h-4" />
             <span>Filters</span>
           </button>
           
           <select 
             value={sortBy}
             onChange={(e) => setSortBy(e.target.value)}
             className="bg-transparent text-primary-900 font-display text-sm uppercase tracking-wider outline-none"
           >
             <option value="newest">Newest</option>
             <option value="price-low">Price: Low to High</option>
             <option value="price-high">Price: High to Low</option>
             <option value="rating">Top Rated</option>
           </select>
        </div>

        {/* Sidebar Filters */}
        <AnimatePresence>
          {(showFilters || window.innerWidth >= 1024) && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full lg:w-64 flex-shrink-0 space-y-8 lg:block overflow-hidden lg:overflow-visible"
            >
              {/* Category Filter */}
              <div>
                <h3 className="font-display font-semibold text-primary-900 uppercase tracking-widest mb-4 text-sm">Categories</h3>
                <ul className="space-y-3">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => setActiveCategory(category)}
                        className={`text-sm tracking-wider transition-colors ${
                          activeCategory === category
                            ? 'text-accent-dark font-medium'
                            : 'text-text-secondary hover:text-primary-900'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-display font-semibold text-primary-900 uppercase tracking-widest mb-4 text-sm flex justify-between">
                  <span>Max Price</span>
                  <span className="text-accent-dark">${priceRange}</span>
                </h3>
                <input 
                  type="range" 
                  min="0" 
                  max="5000" 
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full accent-primary-900 h-1 bg-secondary rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1 w-full">
          {/* Desktop Sort */}
          <div className="hidden lg:flex justify-end mb-6 border-b border-secondary pb-4">
             <div className="flex items-center space-x-2">
                <span className="text-xs font-display text-text-secondary uppercase tracking-widest">Sort By:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-primary-900 font-display text-sm uppercase tracking-wider outline-none cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
             </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><Loader /></div>
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-20">
               <p className="text-text-secondary text-lg font-sans">No products found matching your criteria.</p>
               <button 
                 onClick={() => { setActiveCategory('All'); setPriceRange(5000); if(keyword) navigate('/products'); }}
                 className="mt-6 btn-outline"
               >
                 Clear Filters
               </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsScreen;
