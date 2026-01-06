import React from "react";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import MusicBanner from "../components/MusicBanner";
import NewArrivals from "../components/NewArrivals";
import { Product } from "../types";
import {
  FLASH_SALES,
  CATEGORIES,
  BEST_SELLING,
  EXPLORE_PRODUCTS,
  SERVICE_HIGHLIGHTS,
} from "../constants";

interface HomePageProps {
  onViewProduct: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onViewProduct }) => {
  return (
    <>
      <Hero />
      <section className='max-w-7xl mx-auto px-4 mt-24 mb-14 border-b border-zinc-100 dark:border-zinc-800 pb-14'>
        <SectionHeader
          label="Today's"
          title='Flash Sales'
          hasTimer
          targetDate='2026-12-31T23:59:59'
        />
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {FLASH_SALES.map((p) => (
            <ProductCard key={p.id} product={p} onViewDetails={onViewProduct} />
          ))}
        </div>
      </section>

      <section className='max-w-7xl mx-auto px-4 mb-20 border-b border-zinc-100 dark:border-zinc-800 pb-20'>
        <SectionHeader label='Categories' title='Browse By Category' />
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8'>
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.id} category={c} isActive={c.id === "4"} />
          ))}
        </div>
      </section>

      <section className='max-w-7xl mx-auto px-4 mb-24'>
        <div className='flex justify-between items-end mb-14'>
          <div className='flex-1'>
            <div className='flex items-center gap-4 mb-4'>
              <div className='w-5 h-10 bg-red-500 rounded' />
              <span className='text-red-500 font-semibold'>This Month</span>
            </div>
            <h2 className='text-3xl md:text-4xl font-semibold'>
              Best Selling Products
            </h2>
          </div>
          <button className='bg-[#DB4444] text-white px-12 py-3 rounded font-medium hover:bg-[#b63939] transition-colors'>
            View All
          </button>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {BEST_SELLING.map((p) => (
            <ProductCard key={p.id} product={p} onViewDetails={onViewProduct} />
          ))}
        </div>
      </section>

      <div className='max-w-7xl mx-auto px-4'>
        <MusicBanner />
      </div>

      <section className='max-w-7xl mx-auto px-4 mb-24'>
        <SectionHeader
          label='Our Products'
          title='Explore Our Products'
          hasTimer
          targetDate='2026-09-01T23:59:59'
        />
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12'>
          {EXPLORE_PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} onViewDetails={onViewProduct} />
          ))}
        </div>
      </section>

      <div className='max-w-7xl mx-auto px-4'>
        <NewArrivals />
      </div>

      <section className='max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mt-32 mb-10 text-center'>
        {SERVICE_HIGHLIGHTS.map((item, idx) => (
          <div key={idx} className='flex flex-col items-center'>
            <div className='w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mb-6'>
              <div className='w-14 h-14 rounded-full bg-black text-white flex items-center justify-center'>
                {item.icon}
              </div>
            </div>
            <h4 className='text-xl font-bold mb-2'>{item.title}</h4>
            <p className='text-sm text-zinc-600 dark:text-zinc-400'>
              {item.desc}
            </p>
          </div>
        ))}
      </section>
    </>
  );
};

export default HomePage;
