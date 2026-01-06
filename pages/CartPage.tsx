
import React from 'react';
import { X, ChevronUp, ChevronDown } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { View } from '../store/slices/uiSlice';

interface CartPageProps {
  onNavigate: (view: View) => void;
}

const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);

  const handleUpdateQuantity = (id: string, delta: number) => {
    dispatch(updateQuantity({ id, delta }));
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-in fade-in duration-500">
        <h2 className="text-2xl font-medium mb-6 dark:text-white text-zinc-950">Your cart is empty</h2>
        <button 
          onClick={() => onNavigate('home')}
          className="border border-zinc-400 dark:border-zinc-700 px-12 py-4 rounded font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-950 dark:text-white"
        >
          Return To Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Breadcrumb */}
      <div className="mb-20 text-sm">
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('home')}>Home</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-950 dark:text-white">Cart</span>
      </div>

      {/* Cart Table Header */}
      <div className="hidden md:grid grid-cols-4 bg-white dark:bg-zinc-900 shadow-[0_1px_13px_rgba(0,0,0,0.05)] rounded p-6 mb-10 font-medium text-zinc-950 dark:text-white border border-zinc-50 dark:border-zinc-800">
        <div>Product</div>
        <div className="text-center">Price</div>
        <div className="text-center">Quantity</div>
        <div className="text-right">Subtotal</div>
      </div>

      {/* Cart Items */}
      <div className="space-y-8 mb-6">
        {cartItems.map((item) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 items-center bg-white dark:bg-zinc-900 shadow-[0_1px_13px_rgba(0,0,0,0.05)] rounded p-6 border border-zinc-50 dark:border-zinc-800 relative group transition-transform hover:scale-[1.01]">
            <button 
              onClick={() => handleRemoveItem(item.id)}
              className="absolute top-4 left-4 bg-[#DB4444] text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded flex items-center justify-center p-1">
                <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
              </div>
              <span className="font-medium text-zinc-950 dark:text-white text-sm">{item.name}</span>
            </div>

            <div className="text-center text-zinc-950 dark:text-zinc-300 mt-4 md:mt-0">
              <span className="md:hidden font-medium mr-2">Price:</span>
              ${item.price}
            </div>

            <div className="flex justify-center mt-4 md:mt-0">
              <div className="flex items-center border border-zinc-300 dark:border-zinc-700 rounded px-3 py-1.5 gap-3 min-w-[72px] justify-between">
                <span className="text-zinc-950 dark:text-white text-sm">{item.quantity < 10 ? `0${item.quantity}` : item.quantity}</span>
                <div className="flex flex-col">
                  <button onClick={() => handleUpdateQuantity(item.id, 1)} className="hover:text-[#DB4444] transition-colors p-0.5">
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleUpdateQuantity(item.id, -1)} className="hover:text-[#DB4444] transition-colors p-0.5">
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="text-right font-medium text-zinc-950 dark:text-white mt-4 md:mt-0">
              <span className="md:hidden font-medium mr-2 float-left">Subtotal:</span>
              ${item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>

      {/* Cart Actions */}
      <div className="flex flex-wrap justify-between gap-4 mb-20 mt-10">
        <button 
          onClick={() => onNavigate('home')}
          className="border border-zinc-400 dark:border-zinc-700 px-12 py-4 rounded font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-950 dark:text-white"
        >
          Return To Shop
        </button>
        <button className="border border-zinc-400 dark:border-zinc-700 px-12 py-4 rounded font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-950 dark:text-white">
          Update Cart
        </button>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20">
        {/* Coupon */}
        <div className="flex items-start gap-4 w-full lg:w-auto">
          <input 
            type="text" 
            placeholder="Coupon Code" 
            className="w-full md:w-72 bg-transparent border border-zinc-950 dark:border-zinc-700 rounded px-6 py-4 focus:outline-none focus:border-zinc-600 dark:focus:border-white text-zinc-950 dark:text-white placeholder:text-zinc-400"
          />
          <button className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-colors whitespace-nowrap shadow-md">
            Apply Coupon
          </button>
        </div>

        {/* Cart Total Box */}
        <div className="w-full lg:w-[470px] border-2 border-zinc-950 dark:border-zinc-700 rounded-sm p-8">
          <h3 className="text-xl font-medium mb-8 text-zinc-950 dark:text-white">Cart Total</h3>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-zinc-300 dark:border-zinc-800 pb-4 text-zinc-950 dark:text-white">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-300 dark:border-zinc-800 pb-4 text-zinc-950 dark:text-white">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-medium text-lg text-zinc-950 dark:text-white py-2">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-center mt-6">
              <button 
                onClick={() => onNavigate('checkout')}
                className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-all shadow-lg active:scale-95 w-full md:w-auto md:min-w-[260px]"
              >
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
