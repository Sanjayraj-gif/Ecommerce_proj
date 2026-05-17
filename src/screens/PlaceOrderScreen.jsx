import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { createOrder } from '../slices/orderSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cart = useSelector((state) => state.cart);
  const { order, loading: isLoading, error, success } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
    
    if (success && order) {
       navigate(`/order/${order._id}`);
       dispatch({ type: 'orders/resetOrder' });
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate, success, order, dispatch]);

  const placeOrderHandler = async () => {
    dispatch(createOrder({
      orderItems: cart.cartItems,
      shippingAddress: cart.shippingAddress,
      paymentMethod: cart.paymentMethod,
      itemsPrice: cart.itemsPrice,
      shippingPrice: cart.shippingPrice,
      taxPrice: cart.taxPrice,
      totalPrice: cart.totalPrice,
    }));
    dispatch(clearCartItems());
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 py-12">
      <CheckoutSteps step1 step2 step3 step4 />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-12">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          
          <div>
            <h2 className="text-sm font-display font-semibold text-text-secondary uppercase tracking-widest mb-4">Shipping</h2>
            <p className="font-sans text-primary-900 mb-2">
              <span className="font-semibold">Address: </span>
              {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
              {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
            </p>
          </div>

          <div className="border-t border-secondary/50 pt-8">
            <h2 className="text-sm font-display font-semibold text-text-secondary uppercase tracking-widest mb-4">Payment Method</h2>
            <p className="font-sans text-primary-900 mb-2">
              <span className="font-semibold">Method: </span>
              {cart.paymentMethod}
            </p>
          </div>

          <div className="border-t border-secondary/50 pt-8">
            <h2 className="text-sm font-display font-semibold text-text-secondary uppercase tracking-widest mb-6">Order Items</h2>
            {cart.cartItems.length === 0 ? (
              <Message>Your cart is empty</Message>
            ) : (
              <div className="space-y-6">
                {cart.cartItems.map((item, index) => (
                  <div key={index} className="flex gap-6 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-20 object-cover bg-secondary/30" />
                    <Link to={`/product/${item._id}`} className="flex-1 font-display font-semibold text-primary-900 uppercase tracking-wider hover:text-accent-dark transition-colors">
                      {item.name}
                    </Link>
                    <div className="font-sans text-primary-900">
                      {item.qty} x ${item.price.toFixed(2)} = ${(item.qty * item.price).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary/10 border border-secondary p-8 sticky top-32">
            <h2 className="text-xl font-display font-semibold text-primary-900 uppercase tracking-widest mb-8">Order Summary</h2>
            
            <div className="space-y-6 font-sans text-sm">
                <div className="flex justify-between items-center border-b border-secondary/50 pb-4">
                  <span className="text-text-secondary uppercase tracking-widest font-display text-xs">Items</span>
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

            {error && <div className="mt-6"><Message variant="danger">{error.data?.message || 'Error occurred'}</Message></div>}

            <button
              onClick={placeOrderHandler}
              disabled={cart.cartItems === 0 || isLoading}
              className="w-full btn-primary py-4 mt-10"
            >
              {isLoading ? <Loader /> : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
