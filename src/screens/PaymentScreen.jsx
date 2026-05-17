import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import { ArrowRight, CreditCard } from 'lucide-react';

const PaymentScreen = () => {
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress, cartItems } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 py-12">
      <CheckoutSteps step1 step2 step3 />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-display font-bold text-primary-900 uppercase tracking-widest mb-8">Payment Method</h1>
          
          <form onSubmit={submitHandler} className="space-y-6">
            <div className="space-y-4">
              <label className="block text-xs font-display font-semibold uppercase tracking-widest text-text-secondary mb-4">Select Method</label>
              
              <div 
                className={`border p-6 cursor-pointer flex items-center transition-all ${paymentMethod === 'PayPal' ? 'border-primary-900 bg-secondary/10' : 'border-secondary hover:border-primary-400'}`}
                onClick={() => setPaymentMethod('PayPal')}
              >
                 <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${paymentMethod === 'PayPal' ? 'border-primary-900' : 'border-text-secondary'}`}>
                    {paymentMethod === 'PayPal' && <div className="w-2.5 h-2.5 bg-primary-900 rounded-full"></div>}
                 </div>
                 <span className="font-display font-medium uppercase tracking-wider text-primary-900">PayPal or Credit Card</span>
              </div>
              
              <div 
                className={`border p-6 cursor-pointer flex items-center transition-all ${paymentMethod === 'Stripe' ? 'border-primary-900 bg-secondary/10' : 'border-secondary hover:border-primary-400'}`}
                onClick={() => setPaymentMethod('Stripe')}
              >
                 <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${paymentMethod === 'Stripe' ? 'border-primary-900' : 'border-text-secondary'}`}>
                    {paymentMethod === 'Stripe' && <div className="w-2.5 h-2.5 bg-primary-900 rounded-full"></div>}
                 </div>
                 <CreditCard className="w-5 h-5 mr-3 text-primary-900" />
                 <span className="font-display font-medium uppercase tracking-wider text-primary-900">Stripe</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full md:w-auto mt-8 flex items-center justify-center space-x-2 px-12"
            >
              <span>Continue to Review</span> <ArrowRight className="w-4 h-4" />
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

export default PaymentScreen;
