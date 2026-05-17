import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderDetails } from '../slices/orderSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { MapPin, CreditCard, ShoppingBag, CheckCircle, Package } from 'lucide-react';

const OrderScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { order, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getOrderDetails(id));
  }, [dispatch, id]);

  return loading ? (
    <Loader />
  ) : error ? (
    <Message variant="danger">{error}</Message>
  ) : (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Order Detail</h1>
        <p className="text-slate-500 font-medium">ID: {order._id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping */}
          <div className="glass-card p-8 rounded-[2rem]">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-primary-500" />
              <h2 className="text-xl font-bold text-slate-900">Shipping</h2>
            </div>
            <div className="space-y-2 text-slate-600">
              <p><strong>Name:</strong> {order.user?.name}</p>
              <p><strong>Email:</strong> {order.user?.email}</p>
              <p>
                <strong>Address:</strong> {order.shippingAddress?.address},{' '}
                {order.shippingAddress?.city} {order.shippingAddress?.postalCode},{' '}
                {order.shippingAddress?.country}
              </p>
              {order.isDelivered ? (
                <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-xl mt-2">
                  <CheckCircle className="w-5 h-5 mr-2" /> Delivered on {order.deliveredAt}
                </div>
              ) : (
                <div className="flex items-center text-orange-600 bg-orange-50 p-3 rounded-xl mt-2">
                  <Package className="w-5 h-5 mr-2" /> Not Delivered
                </div>
              )}
            </div>
          </div>

          {/* Payment */}
          <div className="glass-card p-8 rounded-[2rem]">
            <div className="flex items-center space-x-3 mb-4">
              <CreditCard className="w-6 h-6 text-primary-500" />
              <h2 className="text-xl font-bold text-slate-900">Payment</h2>
            </div>
            <div className="space-y-2 text-slate-600">
              <p><strong>Method:</strong> {order.paymentMethod}</p>
              {order.isPaid ? (
                <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-xl mt-2">
                  <CheckCircle className="w-5 h-5 mr-2" /> Paid on {order.paidAt}
                </div>
              ) : (
                <div className="flex items-center text-red-600 bg-red-50 p-3 rounded-xl mt-2">
                  <Package className="w-5 h-5 mr-2" /> Not Paid
                </div>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div className="glass-card p-8 rounded-[2rem]">
            <div className="flex items-center space-x-3 mb-6">
              <ShoppingBag className="w-6 h-6 text-primary-500" />
              <h2 className="text-xl font-bold text-slate-900">Items</h2>
            </div>
            <div className="space-y-4">
              {order.orderItems?.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
                  <div className="flex items-center space-x-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div>
                      <Link to={`/product/${item.product}`} className="font-bold text-slate-800 hover:text-primary-600">
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-500">{item.qty} x ${item.price}</p>
                    </div>
                  </div>
                  <p className="font-bold text-slate-900">${(item.qty * item.price).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="glass-card p-8 rounded-[2rem] sticky top-28">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Summary</h2>
            <div className="space-y-4 font-medium">
              <div className="flex justify-between text-slate-600">
                <span>Items</span>
                <span>${order.itemsPrice?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>${order.shippingPrice?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span>${order.taxPrice?.toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
                <span className="text-slate-900 font-bold">Total</span>
                <span className="text-3xl font-black text-primary-600">${order.totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderScreen;
