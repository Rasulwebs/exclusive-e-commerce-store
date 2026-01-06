
import React from 'react';
import { View } from '../store/slices/uiSlice';

interface NotFoundPageProps {
  onNavigate: (view: View) => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Breadcrumb */}
      <div className="mb-20 text-sm">
        <span 
          className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-zinc-200 transition-colors" 
          onClick={() => onNavigate('home')}
        >
          Home
        </span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-950 dark:text-white font-medium">404 Error</span>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center py-20 md:py-32 text-center">
        <h1 className="text-6xl md:text-[110px] font-medium tracking-wider mb-10 dark:text-white">
          404 Not Found
        </h1>
        <p className="text-zinc-950 dark:text-zinc-300 mb-20 text-base md:text-lg">
          Your visited page not found. You may go home page.
        </p>
        
        <button 
          onClick={() => onNavigate('home')}
          className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-all shadow-lg active:scale-95 text-base"
        >
          Back to home page
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
