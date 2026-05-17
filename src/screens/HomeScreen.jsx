import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { listProducts } from '../slices/productSlice';
import ProductCard from '../components/ProductCard';

const HomeScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(listProducts({}));
  }, [dispatch]);

  // Just grab the first 4 for the featured section
  const featuredProducts = products ? products.slice(0, 4) : [];

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 z-10 mix-blend-multiply"></div>
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Fashion" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="text-white text-sm md:text-base tracking-[0.3em] uppercase font-display mb-4"
          >
             The New Standard
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tighter text-white uppercase leading-[0.9]"
          >
            Redefining <br/> Elegance
          </motion.h1>
          
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            onClick={() => navigate('/products')}
            className="bg-white text-primary-900 px-10 py-4 font-display text-sm uppercase tracking-[0.2em] hover:bg-primary-900 hover:text-white transition-colors duration-500 shadow-elevated"
          >
            Discover Collection
          </motion.button>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold uppercase tracking-widest text-primary-900">Curated Categories</h2>
          <div className="w-12 h-0.5 bg-accent mx-auto mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Women', 'Men', 'Accessories', 'Beauty'].map((category, index) => (
             <motion.div 
               key={category}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: index * 0.1, duration: 0.6 }}
               className="group relative aspect-[3/4] overflow-hidden bg-secondary cursor-pointer"
               onClick={() => navigate(`/search/${category}`)}
             >
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500 z-10"></div>
                <img 
                  src={`https://images.unsplash.com/photo-${index === 0 ? '1515372039744-b8f02a3ae446' : index === 1 ? '1507003211169-0a1dd7228f2d' : index === 2 ? '1584916201218-f4242ceb4809' : '1556228578-0d85b1a4d571'}?q=80&w=800&auto=format&fit=crop`} 
                  alt={category} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-display uppercase tracking-widest">{category}</h3>
                </div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="w-full bg-primary-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-sm font-sans tracking-[0.3em] mb-4 text-accent">LIMITED TIME</h2>
          <h3 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-8">The Fall Collection is Here</h3>
          <button onClick={() => navigate('/products')} className="btn-outline border-white text-white hover:bg-white hover:text-primary-900 mx-auto">
            Shop New Arrivals
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="w-full max-w-7xl mx-auto px-4 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold uppercase tracking-widest text-primary-900">Featured</h2>
            <div className="w-12 h-0.5 bg-accent mt-6"></div>
          </div>
          <button onClick={() => navigate('/products')} className="hidden md:block text-sm font-sans font-medium uppercase tracking-widest text-text-secondary hover:text-primary-900 transition-colors border-b border-transparent hover:border-primary-900 pb-1">
            View All
          </button>
        </div>

        {!loading && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
};

export default HomeScreen;
