
import React, { useState } from 'react';
import { Heart, Eye, Star, Check } from 'lucide-react';
import { Product } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/wishlistSlice';

interface ProductCardProps {
  product: Product;
  showEyeOnly?: boolean;
  onViewDetails?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showEyeOnly, onViewDetails }) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector(state => state.wishlist.items);
  const isInWishlist = wishlistItems.some(i => i.id === product.id);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart({ product }));
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  const handleView = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onViewDetails) onViewDetails(product);
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-sm overflow-hidden flex items-center justify-center p-8 mb-4">
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.discount && (
            <span className="bg-[#DB4444] text-white text-[10px] md:text-xs px-3 py-1 rounded-sm font-medium">
              -{product.discount}%
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          {!showEyeOnly && (
            <button 
              onClick={handleWishlist}
              className={`p-1.5 rounded-full shadow-sm transition-colors ${
                isInWishlist ? 'bg-[#DB4444] text-white' : 'bg-white dark:bg-zinc-800'
              }`}
            >
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          )}
          <button 
            onClick={handleView}
            className="p-1.5 bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:bg-[#DB4444] hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>

        <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110" />

        <button 
          onClick={handleAddToCart}
          className={`absolute bottom-0 left-0 right-0 py-2.5 transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-sm font-medium flex items-center justify-center gap-2 ${
            isAdded ? 'bg-[#00FF66] text-black opacity-100' : 'bg-black text-white opacity-0 group-hover:opacity-100'
          }`}
        >
          {isAdded ? <><Check className="w-4 h-4" /> Added</> : 'Add To Cart'}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold dark:text-white line-clamp-1">{product.name}</h3>
        <div className="flex gap-3 items-center">
          <span className="text-[#DB4444] font-medium">${product.price}</span>
          {product.oldPrice && <span className="text-zinc-500 line-through">${product.oldPrice}</span>}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#FFAD33] text-[#FFAD33]' : 'text-zinc-300'}`} />
            ))}
          </div>
          <span className="text-zinc-500 text-sm">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
