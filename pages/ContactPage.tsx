
import React, { useState } from 'react';
import { Phone, Mail } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (view: 'home' | 'auth' | 'cart' | 'account' | 'checkout' | 'wishlist' | 'contact') => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Your message has been sent successfully!');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSending(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Breadcrumb */}
      <div className="mb-20 text-sm">
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('home')}>Home</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-950 dark:text-white font-medium">Contact</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section: Contact Info */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-zinc-900 shadow-[0_0_15px_rgba(0,0,0,0.05)] rounded-sm p-10 border border-zinc-50 dark:border-zinc-800 space-y-8">
          {/* Call To Us */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#DB4444] text-white rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-medium dark:text-white">Call To Us</h3>
            </div>
            <div className="text-sm space-y-2 text-zinc-800 dark:text-zinc-300">
              <p>We are available 24/7, 7 days a week.</p>
              <p>Phone: +8801611112222</p>
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800" />

          {/* Write To Us */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#DB4444] text-white rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-medium dark:text-white">Write To Us</h3>
            </div>
            <div className="text-sm space-y-2 text-zinc-800 dark:text-zinc-300">
              <p>Fill out our form and we will contact you within 24 hours.</p>
              <p>Emails: customer@exclusive.com</p>
              <p>Emails: support@exclusive.com</p>
            </div>
          </div>
        </div>

        {/* Right Section: Form */}
        <div className="flex-1 bg-white dark:bg-zinc-900 shadow-[0_0_15px_rgba(0,0,0,0.05)] rounded-sm p-10 border border-zinc-50 dark:border-zinc-800">
          <form onSubmit={handleSendMessage} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                required
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name *" 
                className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
              />
              <input 
                required
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email *" 
                className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
              />
              <input 
                required
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Your Phone *" 
                className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
              />
            </div>

            <textarea 
              required
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your Massage" 
              className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none min-h-[200px] resize-none" 
            />

            <div className="flex justify-end">
              <button 
                type="submit"
                disabled={isSending}
                className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
