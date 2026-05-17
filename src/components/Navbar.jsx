import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Search, Menu, Heart, X } from 'lucide-react';
import { logout } from '../slices/userSlice';

const Navbar = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.user);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  
  const [keyword, setKeyword] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/login');
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
    } else {
      navigate('/');
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-secondary/50">
      <div className="container mx-auto px-4 py-5 flex items-center justify-between">
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-primary-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link to="/" className="text-2xl font-black font-display tracking-widest text-primary-900 uppercase">
          Voguish
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-lg mx-12">
          <form onSubmit={submitHandler} className="w-full relative group">
            <input
              type="text"
              name="q"
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="SEARCH THE COLLECTION..."
              className="w-full bg-transparent border-b border-secondary focus:border-primary-900 py-2 pl-2 pr-10 outline-none transition-colors duration-300 placeholder-text-secondary/50 text-sm font-display tracking-widest"
            />
            <button type="submit" className="absolute right-2 top-2 text-text-secondary group-hover:text-primary-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <Link to="/wishlist" className="hidden sm:block relative text-primary-900 hover:text-accent-dark transition-colors">
            <Heart className="w-5 h-5" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          
          <Link to="/cart" className="relative text-primary-900 hover:text-accent-dark transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                {cartItems.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div className="group relative">
              <button className="flex items-center space-x-2 text-primary-900 hover:text-accent-dark transition-colors">
                <User className="w-5 h-5" />
              </button>
              <div className="absolute right-0 top-full mt-4 w-48 bg-white border border-secondary shadow-elevated py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <Link to="/profile" className="block px-6 py-2 text-sm font-medium hover:bg-secondary/30 transition-colors">MY ACCOUNT</Link>
                {userInfo.isAdmin && (
                  <Link to="/admin/dashboard" className="block px-6 py-2 text-sm font-medium hover:bg-secondary/30 transition-colors">DASHBOARD</Link>
                )}
                <button
                  onClick={logoutHandler}
                  className="w-full text-left px-6 py-2 text-sm font-medium hover:bg-secondary/30 transition-colors flex items-center"
                >
                   LOGOUT
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="text-primary-900 hover:text-accent-dark transition-colors">
              <User className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu & Search */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-secondary p-4 shadow-elevated animate-fade-in">
          <form onSubmit={submitHandler} className="w-full relative mb-6">
            <input
              type="text"
              name="q"
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="SEARCH..."
              className="w-full bg-secondary/20 border-b border-primary-900 py-3 pl-2 pr-10 outline-none text-sm font-display tracking-widest"
            />
            <button type="submit" className="absolute right-2 top-3 text-primary-900">
              <Search className="w-5 h-5" />
            </button>
          </form>
          <div className="flex flex-col space-y-4">
             <Link to="/products" className="text-sm font-display tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>SHOP ALL</Link>
             <Link to="/wishlist" className="text-sm font-display tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>WISHLIST</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
