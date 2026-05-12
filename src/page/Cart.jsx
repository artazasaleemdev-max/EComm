import React, { useEffect } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import useStore from '../store/useStore';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { toast } from 'sonner';

function Cart() {
  const cart = useStore((state) => state.cart);
  const cartLoading = useStore((state) => state.cartLoading);
  const fetchCart = useStore((state) => state.fetchCart);
  const updateCartQuantity = useStore((state) => state.updateCartQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const subtotal = cart?.reduce((acc, item) => acc + (item.price * item.quantity), 0) || 0;
  const shipping = cart?.length > 0 ? 15.00 : 0;
  const total = subtotal + shipping;

  if (cartLoading) {
    return (
      <Loader/>
    );
  }

  function checkOutHandler() {
    toast.success("Checkout");
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="inline-flex items-center justify-center p-2 bg-purple-600/10 rounded-xl mb-4 border border-purple-500/20">
              <ShoppingCart className="w-6 h-6 text-purple-500" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Your <span className="text-purple-500">Cart</span>
            </h1>
          </div>
          <Link 
            to="/products" 
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Shopping
          </Link>
        </div>

        {cart && cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-4 flex gap-4 items-center group hover:border-purple-500/30 transition-all shadow-xl shadow-black/20"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-neutral-800 shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="grow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg line-clamp-1">{item.title}</h3>
                      <p className="text-purple-500 font-bold">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-800 rounded-full px-3 py-1">
                        <button 
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-white font-medium w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-500 hover:text-red-500 transition-colors p-2 hover:bg-red-500/10 rounded-xl cursor-pointer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sticky top-8 shadow-2xl shadow-black/40">
                <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-neutral-400">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Shipping</span>
                    <span className="text-white">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-neutral-800 my-4" />
                  <div className="flex justify-between text-xl font-bold text-white">
                    <span>Total</span>
                    <span className="text-purple-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-purple-600/20 active:scale-95 cursor-pointer"onClick={checkOutHandler}>
                  Proceed to Checkout
                </button>

                <p className="text-center text-neutral-500 text-xs mt-4">
                  Secure Checkout Powered by Stripe
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-neutral-900/30 border-2 border-dashed border-neutral-800 rounded-3xl">
            <div className="inline-flex items-center justify-center p-6 bg-neutral-800 rounded-full mb-6">
              <ShoppingBag className="w-12 h-12 text-neutral-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
            <p className="text-neutral-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-full transition-all shadow-lg shadow-purple-600/20 cursor-pointer"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;