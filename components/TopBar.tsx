
import React from 'react';
import { ChevronDown } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <div className="bg-black text-white text-sm py-3 px-4 md:px-0">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center relative">
        <div className="flex flex-col md:flex-row items-center gap-2">
          <p className="text-center md:text-left">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </p>
          <a href="#" className="font-semibold underline decoration-1 underline-offset-4">
            ShopNow
          </a>
        </div>
        <div className="mt-2 md:mt-0 md:absolute md:right-0 flex items-center gap-1 cursor-pointer">
          <span>English</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
