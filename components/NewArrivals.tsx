
import React from 'react';

const NewArrivals: React.FC = () => {
  return (
    <section className="mb-20">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-5 h-10 bg-red-500 rounded" />
        <span className="text-red-500 font-semibold">Featured</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-semibold mb-10 dark:text-white">New Arrival</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
        {/* PS5 - Large Left */}
        <div className="md:col-span-2 relative bg-black rounded overflow-hidden group">
          <img 
            src="https://picsum.photos/seed/ps5/800/800" 
            className="absolute bottom-0 left-0 w-full h-auto object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" 
            alt="PlayStation 5"
          />
          <div className="absolute bottom-8 left-8 text-white z-10 max-w-[240px]">
            <h3 className="text-2xl font-semibold mb-3">PlayStation 5</h3>
            <p className="text-sm text-zinc-300 mb-4">Black and White version of the PS5 coming out on sale.</p>
            <a href="#" className="font-medium border-b border-zinc-400 pb-0.5 hover:border-white transition-colors">Shop Now</a>
          </div>
        </div>

        {/* Right Column Grid */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-rows-2 gap-6">
          {/* Women's Collection - Top Right */}
          <div className="relative bg-zinc-950 rounded overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/woman/600/300" 
              className="absolute right-0 bottom-0 h-full w-auto object-cover opacity-70 group-hover:scale-105 transition-transform duration-500" 
              alt="Women's Collection"
            />
            <div className="absolute bottom-6 left-6 text-white z-10 max-w-[240px]">
              <h3 className="text-xl font-semibold mb-2">Women's Collections</h3>
              <p className="text-xs text-zinc-300 mb-3">Featured woman collections that give you another vibe.</p>
              <a href="#" className="font-medium border-b border-zinc-400 pb-0.5 text-sm hover:border-white transition-colors">Shop Now</a>
            </div>
          </div>

          {/* Bottom Row - Two Small Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="relative bg-zinc-950 rounded overflow-hidden group p-6 flex items-center justify-center">
              <img 
                src="https://picsum.photos/seed/speakers/300/300" 
                className="w-3/4 h-auto object-contain opacity-80 group-hover:scale-110 transition-transform duration-500" 
                alt="Speakers"
              />
              <div className="absolute bottom-4 left-4 text-white z-10">
                <h3 className="text-lg font-semibold mb-1">Speakers</h3>
                <p className="text-[10px] text-zinc-300 mb-2">Amazon wireless speakers</p>
                <a href="#" className="font-medium border-b border-zinc-400 pb-0.5 text-xs hover:border-white transition-colors">Shop Now</a>
              </div>
            </div>
            <div className="relative bg-zinc-950 rounded overflow-hidden group p-6 flex items-center justify-center">
              <img 
                src="https://picsum.photos/seed/perfume/300/300" 
                className="w-3/4 h-auto object-contain opacity-80 group-hover:scale-110 transition-transform duration-500" 
                alt="Perfume"
              />
              <div className="absolute bottom-4 left-4 text-white z-10">
                <h3 className="text-lg font-semibold mb-1">Perfume</h3>
                <p className="text-[10px] text-zinc-300 mb-2">GUCCI INTENSE OUD EDP</p>
                <a href="#" className="font-medium border-b border-zinc-400 pb-0.5 text-xs hover:border-white transition-colors">Shop Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
