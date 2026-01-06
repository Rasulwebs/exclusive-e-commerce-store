
import React from 'react';

const MusicBanner: React.FC = () => {
  return (
    <section className="bg-black dark:bg-zinc-900 rounded overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-14 mb-16 relative">
      <div className="md:w-1/2 z-10 text-center md:text-left mb-8 md:mb-0">
        <p className="text-[#00FF66] font-semibold mb-8">Categories</p>
        <h2 className="text-3xl md:text-5xl font-semibold text-white mb-10 leading-tight">
          Enhance Your <br className="hidden md:block" /> Music Experience
        </h2>
        
        <div className="flex justify-center md:justify-start gap-4 mb-10">
          {[
            { label: 'Hours', val: '23' },
            { label: 'Days', val: '05' },
            { label: 'Minutes', val: '59' },
            { label: 'Seconds', val: '35' }
          ].map((item) => (
            <div key={item.label} className="w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center">
              <span className="text-black font-bold text-lg leading-tight">{item.val}</span>
              <span className="text-black text-[10px] font-medium">{item.label}</span>
            </div>
          ))}
        </div>

        <button className="bg-[#00FF66] hover:bg-[#00e65c] text-white px-10 py-4 rounded font-medium transition-colors">
          Buy Now!
        </button>
      </div>

      <div className="md:w-1/2 relative">
        <div className="absolute inset-0 bg-white/20 blur-[80px] rounded-full" />
        <img 
          src="https://picsum.photos/seed/speaker/600/400" 
          alt="JBL Speaker" 
          className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default MusicBanner;
