
import React, { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import { View } from '../store/slices/uiSlice';

interface CheckoutPageProps {
  onNavigate: (view: View) => void;
  user: any;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate, user }) => {
  const cartItems = useAppSelector(state => state.cart.items);
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    companyName: '',
    streetAddress: user?.address || '',
    apartment: '',
    townCity: '',
    phoneNumber: user?.emailOrPhone || '',
    emailAddress: user?.emailOrPhone?.includes('@') ? user.emailOrPhone : '',
    saveInfo: true
  });
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'cod'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 0; 
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      alert('Order placed successfully! Thank you for shopping with Exclusive.');
      // Ideally dispatch clearCart action here
      setIsProcessing(false);
      onNavigate('home');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Breadcrumb */}
      <div className="mb-14 text-sm">
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('account')}>Account</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('account')}>My Account</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('home')}>Product</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('cart')}>View Cart</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-950 dark:text-white font-medium">CheckOut</span>
      </div>

      <h1 className="text-4xl font-semibold mb-12 dark:text-white">Billing Details</h1>

      <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-20">
        {/* Billing Form */}
        <div className="flex-1 space-y-8 max-w-xl">
          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">First Name<span className="text-[#DB4444]">*</span></label>
            <input 
              required
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              type="text" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Company Name</label>
            <input 
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              type="text" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Street Address<span className="text-[#DB4444]">*</span></label>
            <input 
              required
              name="streetAddress"
              value={formData.streetAddress}
              onChange={handleInputChange}
              type="text" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Apartment, floor, etc. (optional)</label>
            <input 
              name="apartment"
              value={formData.apartment}
              onChange={handleInputChange}
              type="text" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Town/City<span className="text-[#DB4444]">*</span></label>
            <input 
              required
              name="townCity"
              value={formData.townCity}
              onChange={handleInputChange}
              type="text" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Phone Number<span className="text-[#DB4444]">*</span></label>
            <input 
              required
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              type="tel" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Email Address<span className="text-[#DB4444]">*</span></label>
            <input 
              required
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleInputChange}
              type="email" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border-none rounded p-4 outline-none focus:ring-1 focus:ring-zinc-300 dark:text-white" 
            />
          </div>

          <div className="flex items-center gap-3 pt-4">
            <div className="relative">
              <input 
                type="checkbox" 
                id="saveInfo" 
                name="saveInfo"
                checked={formData.saveInfo}
                onChange={handleInputChange}
                className="w-6 h-6 rounded border-none appearance-none bg-zinc-200 dark:bg-zinc-800 checked:bg-[#DB4444] transition-colors cursor-pointer" 
              />
              {formData.saveInfo && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white font-bold text-sm">
                  ✓
                </div>
              )}
            </div>
            <label htmlFor="saveInfo" className="text-sm dark:text-white cursor-pointer select-none">Save this information for faster check-out next time</label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[530px] pt-8 space-y-8">
          {/* Product Items */}
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded flex items-center justify-center p-1">
                    <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <span className="dark:text-white text-sm line-clamp-1">{item.name}</span>
                </div>
                <span className="dark:text-white font-medium">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Pricing Details */}
          <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div className="flex justify-between dark:text-white">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 dark:text-white">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-medium dark:text-white">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <input 
                  type="radio" 
                  id="bank" 
                  name="payment" 
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="w-6 h-6 border-2 border-zinc-300 dark:border-zinc-600 rounded-full appearance-none bg-white dark:bg-zinc-800 checked:bg-black dark:checked:bg-white checked:border-[5px] checked:border-white dark:checked:border-zinc-800 ring-1 ring-zinc-300 dark:ring-zinc-600 transition-all cursor-pointer"
                />
                <label htmlFor="bank" className="dark:text-white cursor-pointer font-medium">Bank</label>
              </div>
              <div className="flex items-center gap-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-4 grayscale hover:grayscale-0 transition-all opacity-80" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="MasterCard" className="h-4 grayscale hover:grayscale-0 transition-all opacity-80" />
                <div className="flex gap-1">
                  <span className="text-[10px] font-bold text-red-600">bKash</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <input 
                type="radio" 
                id="cod" 
                name="payment" 
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
                className="w-6 h-6 border-2 border-zinc-300 dark:border-zinc-600 rounded-full appearance-none bg-white dark:bg-zinc-800 checked:bg-black dark:checked:bg-white checked:border-[5px] checked:border-white dark:checked:border-zinc-800 ring-1 ring-zinc-300 dark:ring-zinc-600 transition-all cursor-pointer"
              />
              <label htmlFor="cod" className="dark:text-white cursor-pointer font-medium">Cash on delivery</label>
            </div>
          </div>

          {/* Coupon */}
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Coupon Code" 
              className="flex-1 bg-transparent border border-zinc-950 dark:border-zinc-700 rounded px-6 py-4 focus:outline-none focus:border-zinc-600 dark:focus:border-white text-zinc-950 dark:text-white placeholder:text-zinc-400"
            />
            <button type="button" className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-colors whitespace-nowrap shadow-md">
              Apply Coupon
            </button>
          </div>

          {/* Place Order Button */}
          <button 
            type="submit"
            disabled={isProcessing}
            className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-all shadow-lg active:scale-95 w-full md:w-auto md:min-w-[190px] disabled:opacity-50"
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
