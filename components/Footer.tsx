
import React from 'react';
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-6 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
        {/* Exclusive */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">Exclusive</h3>
          <div className="space-y-4">
            <h4 className="font-medium text-xl">Subscribe</h4>
            <p className="text-zinc-300">Get 10% off your first order</p>
            <div className="flex items-center border border-white p-3 rounded bg-transparent">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent text-sm w-full outline-none placeholder:text-zinc-500" 
              />
              <Send className="w-5 h-5 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="space-y-6">
          <h4 className="font-medium text-xl">Support</h4>
          <div className="space-y-4 text-zinc-300">
            <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>
        </div>

        {/* Account */}
        <div className="space-y-6">
          <h4 className="font-medium text-xl">Account</h4>
          <div className="space-y-4 text-zinc-300">
            <p className="cursor-pointer hover:text-white">My Account</p>
            <p className="cursor-pointer hover:text-white">Login / Register</p>
            <p className="cursor-pointer hover:text-white">Cart</p>
            <p className="cursor-pointer hover:text-white">Wishlist</p>
            <p className="cursor-pointer hover:text-white">Shop</p>
          </div>
        </div>

        {/* Quick Link */}
        <div className="space-y-6">
          <h4 className="font-medium text-xl">Quick Link</h4>
          <div className="space-y-4 text-zinc-300">
            <p className="cursor-pointer hover:text-white">Privacy Policy</p>
            <p className="cursor-pointer hover:text-white">Terms Of Use</p>
            <p className="cursor-pointer hover:text-white">FAQ</p>
            <p className="cursor-pointer hover:text-white">Contact</p>
          </div>
        </div>

        {/* Download App */}
        <div className="space-y-6">
          <h4 className="font-medium text-xl">Download App</h4>
          <div className="space-y-4 text-zinc-300">
            <p className="text-xs">Save $3 with App New User Only</p>
            <div className="flex gap-2">
              <div className="bg-zinc-800 p-2 rounded">
                 <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=Example" alt="QR" className="w-20 h-20" />
              </div>
              <div className="space-y-2 flex flex-col justify-between">
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="w-28 cursor-pointer" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="w-28 cursor-pointer" />
              </div>
            </div>
            <div className="flex gap-6 pt-2">
              <Facebook className="w-6 h-6 cursor-pointer hover:text-zinc-400" />
              <Twitter className="w-6 h-6 cursor-pointer hover:text-zinc-400" />
              <Instagram className="w-6 h-6 cursor-pointer hover:text-zinc-400" />
              <Linkedin className="w-6 h-6 cursor-pointer hover:text-zinc-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-6 text-center text-zinc-500 text-sm">
        &copy; Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
};

export default Footer;
