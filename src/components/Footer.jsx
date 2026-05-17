import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-black mb-4 tracking-tighter">ZENITH</h2>
          <p className="text-slate-400 text-sm">
            Experience the pinnacle of fashion and technology with our curated collection of premium products.
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Shop</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Home & Garden</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li>Contact Us</li>
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>FAQs</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Newsletter</h3>
          <p className="text-slate-400 text-sm mb-4">Join our community for exclusive updates and offers.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-primary-500 outline-none"
            />
            <button className="bg-primary-600 px-4 py-2 rounded-r-lg font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} ZENITH E-COMMERCE. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
