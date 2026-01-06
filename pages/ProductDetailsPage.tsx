import React, { useState, useEffect } from "react";
import { Star, Heart, Truck, RotateCcw, Minus, Plus } from "lucide-react";
import { Product } from "../types";
import ProductCard from "../components/ProductCard";
import { EXPLORE_PRODUCTS } from "../constants";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleWishlist } from "../store/slices/wishlistSlice";

interface ProductDetailsPageProps {
  product: Product | null;
  onNavigate: (view: string) => void;
  onViewDetails: (product: Product) => void;
}

const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  onNavigate,
  onViewDetails,
}) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [mainImage, setMainImage] = useState("");

  const isInWishlist = product
    ? wishlistItems.some((item) => item.id === product.id)
    : false;

  // Mock sizes and default description as per design image
  const sizes = ["XS", "S", "M", "L", "XL"];
  const description =
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.";

  // Get related items (excluding current product)
  const relatedItems = EXPLORE_PRODUCTS.filter(
    (item) => item.id !== product?.id
  ).slice(0, 4);

  useEffect(() => {
    if (product) {
      setMainImage(product.image);
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      } else {
        setSelectedColor("#A0BCE0"); // Default light blue from image
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className='max-w-7xl mx-auto px-4 py-20 text-center animate-in fade-in'>
        <h2 className='text-2xl font-medium dark:text-white mb-6'>
          Product not found
        </h2>
        <button
          onClick={() => onNavigate("home")}
          className='bg-[#DB4444] text-white px-12 py-4 rounded hover:bg-[#b63939] transition-colors'
        >
          Return to Home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    const savedCart = localStorage.getItem("exclusive_cart");
    let cartItems = savedCart ? JSON.parse(savedCart) : [];

    const existingIndex = cartItems.findIndex(
      (item: any) => item.id === product.id
    );
    if (existingIndex > -1) {
      cartItems[existingIndex].quantity += quantity;
    } else {
      cartItems.push({ ...product, quantity: quantity });
    }

    localStorage.setItem("exclusive_cart", JSON.stringify(cartItems));
    window.dispatchEvent(new Event("storage"));
    alert(`Added ${quantity} x ${product.name} to cart!`);
  };

  const handleToggleWishlist = () => {
    if (product) {
      dispatch(toggleWishlist(product));
    }
  };

  return (
    <div className='max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-4 duration-700'>
      {/* Breadcrumb */}
      <div className='mb-14 text-sm'>
        <span
          className='text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white'
          onClick={() => onNavigate("home")}
        >
          Account
        </span>
        <span className='text-zinc-500 mx-2'>/</span>
        <span className='text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white'>
          {product.category}
        </span>
        <span className='text-zinc-500 mx-2'>/</span>
        <span className='text-zinc-950 dark:text-white font-medium'>
          {product.name}
        </span>
      </div>

      <div className='flex flex-col lg:flex-row gap-16 mb-32 items-start'>
        {/* Left: Image Gallery */}
        <div className='flex flex-col-reverse md:flex-row gap-4 w-full lg:flex-1'>
          {/* Thumbnails */}
          <div className='flex md:flex-col gap-4 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0'>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className='w-24 md:w-32 aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-sm flex items-center justify-center p-4 cursor-pointer hover:ring-1 ring-zinc-300 dark:ring-zinc-700 transition-all shrink-0'
              >
                <img
                  src={product.image}
                  alt=''
                  className='max-w-full max-h-full object-contain'
                />
              </div>
            ))}
          </div>
          {/* Main Image */}
          <div className='flex-1 bg-[#F5F5F5] dark:bg-zinc-900 rounded-sm flex items-center justify-center p-8 md:p-12 min-h-[400px] md:min-h-[500px]'>
            <img
              src={mainImage}
              alt={product.name}
              className='max-w-full max-h-full object-contain drop-shadow-2xl'
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div className='w-full lg:w-[450px] space-y-6'>
          <h1 className='text-2xl font-semibold dark:text-white'>
            {product.name}
          </h1>

          <div className='flex items-center gap-4 text-sm'>
            <div className='flex items-center gap-1'>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-[#FFAD33] text-[#FFAD33]"
                      : "text-zinc-300"
                  }`}
                />
              ))}
              <span className='text-zinc-500 ml-1'>
                ({product.reviews} Reviews)
              </span>
            </div>
            <span className='text-zinc-300'>|</span>
            <span className='text-[#00FF66]'>In Stock</span>
          </div>

          <div className='text-2xl font-medium dark:text-white'>
            ${product.price.toFixed(2)}
          </div>

          <p className='text-sm leading-relaxed dark:text-zinc-400 pb-6 border-b border-zinc-200 dark:border-zinc-800'>
            {description}
          </p>

          {/* Color Selector */}
          <div className='flex items-center gap-6'>
            <span className='text-xl dark:text-white'>Colours:</span>
            <div className='flex gap-2'>
              {["#A0BCE0", "#E07575"].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-5 h-5 rounded-full p-0.5 border-2 transition-all ${
                    selectedColor === c
                      ? "border-zinc-950 dark:border-white"
                      : "border-transparent"
                  }`}
                >
                  <div
                    className='w-full h-full rounded-full'
                    style={{ backgroundColor: c }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className='flex items-center gap-6'>
            <span className='text-xl dark:text-white'>Size:</span>
            <div className='flex gap-2'>
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-10 h-8 rounded border transition-all text-sm font-medium ${
                    selectedSize === s
                      ? "bg-[#DB4444] text-white border-[#DB4444]"
                      : "bg-transparent text-zinc-950 dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-[#DB4444]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and CTA */}
          <div className='flex items-center gap-4 pt-4'>
            <div className='flex items-center border border-zinc-400 dark:border-zinc-600 rounded overflow-hidden h-11 w-fit bg-white dark:bg-zinc-900'>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className='w-10 h-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border-r border-zinc-400 dark:border-zinc-600 group'
              >
                <Minus className='w-4 h-4 group-hover:text-[#DB4444] dark:text-white' />
              </button>
              <div className='w-20 h-full flex items-center justify-center font-semibold text-lg dark:text-white'>
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className='w-10 h-full flex items-center justify-center bg-[#DB4444] text-white hover:bg-[#b63939] transition-colors'
              >
                <Plus className='w-4 h-4' />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className='flex-1 bg-[#DB4444] text-white h-11 rounded font-medium hover:bg-[#b63939] transition-all shadow-md active:scale-95 px-12'
            >
              Buy Now
            </button>

            <button
              onClick={handleToggleWishlist}
              className={`w-11 h-11 flex items-center justify-center rounded border transition-colors ${
                isInWishlist
                  ? "bg-[#DB4444] border-[#DB4444] text-white"
                  : "border-zinc-400 dark:border-zinc-600 dark:text-white hover:border-[#DB4444]"
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`}
              />
            </button>
          </div>

          {/* Delivery Info */}
          <div className='border border-zinc-300 dark:border-zinc-700 rounded-sm mt-10 divide-y divide-zinc-300 dark:divide-zinc-700'>
            <div className='flex items-center gap-4 p-4'>
              <Truck className='w-10 h-10 dark:text-white' />
              <div>
                <h4 className='font-medium dark:text-white text-base'>
                  Free Delivery
                </h4>
                <p className='underline text-xs dark:text-zinc-400 cursor-pointer'>
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className='flex items-center gap-4 p-4'>
              <RotateCcw className='w-10 h-10 dark:text-white' />
              <div>
                <h4 className='font-medium dark:text-white text-base'>
                  Return Delivery
                </h4>
                <p className='text-xs dark:text-zinc-400'>
                  Free 30 Days Delivery Returns.{" "}
                  <span className='underline cursor-pointer'>Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items Section */}
      <div className='space-y-12'>
        <div className='flex items-center gap-4'>
          <div className='w-5 h-10 bg-[#DB4444] rounded' />
          <h2 className='text-xl font-semibold dark:text-white'>
            Related Item
          </h2>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {relatedItems.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
