
import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

const SIDEBAR_LINKS = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty"
];

const SLIDES = [
  {
    subtitle: 'iPhone 14 Series',
    title: 'Up to 10% \n off Voucher',
    image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    subtitle: 'Smart Watches',
    title: 'New Fitness \n Tracking Gear',
    image: 'https://images.unsplash.com/photo-1544117518-30df57809ca1?auto=format&fit=crop&q=80&w=800',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    subtitle: 'Gaming Gear',
    title: 'Level Up Your \n Experience',
    image: 'https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?auto=format&fit=crop&q=80&w=800',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    subtitle: 'Home Audio',
    title: 'Surround Yourself \n With Sound',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    subtitle: 'Summer Fashion',
    title: 'Fresh Styles \n For Everyone',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-0 lg:gap-10">
      {/* Sidebar */}
      <div className="hidden lg:block w-64 border-r border-zinc-200 dark:border-zinc-800 pt-10 pr-6 space-y-4">
        {SIDEBAR_LINKS.map((link, idx) => (
          <div key={link} className="flex items-center justify-between cursor-pointer group hover:text-red-500 transition-colors dark:text-zinc-300">
            <span>{link}</span>
            {(idx === 0 || idx === 1) && <ChevronRight className="w-4 h-4" />}
          </div>
        ))}
      </div>

      {/* Slider */}
      <div className="flex-1 pt-4 lg:pt-10 overflow-hidden">
        <div className="bg-black rounded-sm relative aspect-[21/9] flex items-center group overflow-hidden">
          {SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 flex items-center ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div className="p-8 md:p-16 text-white w-full md:w-1/2 z-20">
                <div className="flex items-center gap-4 mb-5">
                  <img src={slide.logo} alt="Brand" className="w-10 h-10 invert" />
                  <span className="text-zinc-300">{slide.subtitle}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight whitespace-pre-line">
                  {slide.title}
                </h1>
                <button className="flex items-center gap-2 font-medium border-b border-white/50 pb-1 hover:border-white transition-all">
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="hidden md:flex absolute right-0 top-0 bottom-0 w-1/2 items-center justify-center p-10">
                <img 
                  src={slide.image} 
                  alt={slide.subtitle} 
                  className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}

          {/* Dots Pagination */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
            {SLIDES.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentSlide(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 border-2 ${
                  i === currentSlide 
                    ? 'bg-red-500 border-white w-3 h-3' 
                    : 'bg-zinc-500 border-transparent hover:bg-zinc-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
