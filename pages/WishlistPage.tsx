import React from "react";
import { Trash2, ShoppingCart } from "lucide-react";
import { Product } from "../types";
import { EXPLORE_PRODUCTS } from "../constants";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleWishlist, clearWishlist } from "../store/slices/wishlistSlice";
import { addToCart } from "../store/slices/cartSlice";
import { View } from "../store/slices/uiSlice";
import ProductCard from "@/components/ProductCard";

interface WishlistPageProps {
  onNavigate: (view: View) => void;
  onViewDetails?: (product: Product) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({
  onNavigate,
  onViewDetails,
}) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const recommendedItems = EXPLORE_PRODUCTS.slice(0, 4);

  const handleRemoveFromWishlist = (product: Product) => {
    dispatch(toggleWishlist(product));
  };

  const moveAllToBag = () => {
    wishlistItems.forEach((item) => {
      dispatch(addToCart({ product: item, quantity: 1 }));
    });
    dispatch(clearWishlist());
    onNavigate("cart");
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({ product, quantity: 1 }));
  };

  return (
    <div className='max-w-7xl mx-auto px-4 py-16 animate-in fade-in duration-500'>
      {/* Wishlist Section */}
      <div className='flex justify-between items-center mb-12'>
        <h2 className='text-xl font-medium dark:text-white'>
          Wishlist ({wishlistItems.length})
        </h2>
        {wishlistItems.length > 0 && (
          <button
            onClick={moveAllToBag}
            className='border border-zinc-400 dark:border-zinc-700 px-10 py-4 rounded font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-950 dark:text-white'
          >
            Move All To Bag
          </button>
        )}
      </div>

      {wishlistItems.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20'>
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className='group cursor-pointer'
              onClick={() => onViewDetails && onViewDetails(item)}
            >
              <div className='relative aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-sm overflow-hidden flex items-center justify-center p-8 mb-4'>
                {item.discount && (
                  <div className='absolute top-3 left-3 z-10'>
                    <span className='bg-[#DB4444] text-white text-[10px] md:text-xs px-3 py-1 rounded-sm font-medium'>
                      -{item.discount}%
                    </span>
                  </div>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFromWishlist(item);
                  }}
                  className='absolute top-3 right-3 p-1.5 bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:bg-[#DB4444] hover:text-white transition-colors z-10'
                >
                  <Trash2 className='w-5 h-5' />
                </button>

                <img
                  src={item.image}
                  alt={item.name}
                  className='max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300'
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(item);
                  }}
                  className='absolute bottom-0 left-0 right-0 bg-black text-white py-2.5 text-sm font-medium flex items-center justify-center gap-2'
                >
                  <ShoppingCart className='w-4 h-4' /> Add To Cart
                </button>
              </div>
              <div className='space-y-2'>
                <h3 className='font-semibold text-zinc-950 dark:text-white text-base leading-tight line-clamp-1'>
                  {item.name}
                </h3>
                <div className='flex gap-3 items-center'>
                  <span className='text-[#DB4444] font-medium text-base'>
                    ${item.price}
                  </span>
                  {item.oldPrice && (
                    <span className='text-zinc-500 dark:text-zinc-400 line-through text-base'>
                      ${item.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className='py-20 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg mb-20'>
          <p className='text-zinc-500 mb-6'>Your wishlist is empty</p>
          <button
            onClick={() => onNavigate("home")}
            className='text-[#DB4444] font-medium hover:underline underline-offset-4'
          >
            Start exploring
          </button>
        </div>
      )}

      {/* Recommended Section */}
      <div className='flex justify-between items-center mb-12'>
        <div className='flex items-center gap-4'>
          <div className='w-5 h-10 bg-[#DB4444] rounded' />
          <h2 className='text-xl font-medium dark:text-white'>Just For You</h2>
        </div>
        <button
          onClick={() => onNavigate("home")}
          className='border border-zinc-400 dark:border-zinc-700 px-10 py-4 rounded font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-950 dark:text-white'
        >
          See All
        </button>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
        {recommendedItems.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            showEyeOnly
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
