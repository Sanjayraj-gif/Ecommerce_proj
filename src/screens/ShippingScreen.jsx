import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import { ArrowRight } from 'lucide-react';

const ShippingScreen = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress, cartItems } = cart;

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 py-12">
      <CheckoutSteps step1 step2 />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-display font-bold text-primary-900 uppercase tracking-widest mb-8">Shipping Address</h1>
          
          <form onSubmit={submitHandler} className="space-y-6">
            <div>
              <label className="block text-xs font-display font-semibold uppercase tracking-widest text-text-secondary mb-2">Address</label>
              <input
                type="text"
                className="input-field"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-widest text-text-secondary mb-2">City</label>
                <input
                  type="text"
                  className="input-field"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-widest text-text-secondary mb-2">Postal Code</label>
                <input
                  type="text"
                  className="input-field"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-display font-semibold uppercase tracking-widest text-text-secondary mb-2">Country</label>
              <input
                type="text"
                className="input-field"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full md:w-auto mt-8 flex items-center justify-center space-x-2 px-12"
            >
              <span>Continue to Payment</span> <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary/10 border border-secondary p-8 sticky top-32">
            <h2 className="text-xl font-display font-semibold text-primary-900 uppercase tracking-widest mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
               {cartItems.map((item, index) => (
                 <div key={index} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-20 object-cover bg-secondary/30" />
                    <div className="flex-1 flex flex-col justify-center">
                       <span className="font-display font-medium text-primary-900 text-sm uppercase tracking-wider line-clamp-1">{item.name}</span>
                       <span className="text-text-secondary text-xs mt-1">Qty: {item.qty}</span>
                       <span className="text-primary-900 text-sm font-sans font-medium mt-1">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                 </div>
               ))}
            </div>

            <div className="space-y-4 font-sans text-sm border-t border-secondary/50 pt-6">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Subtotal</span>
                <span className="text-primary-900 font-medium">${cart.itemsPrice || cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingScreen;
