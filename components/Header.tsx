import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  Sun,
  Moon,
  LogOut,
  ShoppingBag,
  XCircle,
  Star,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleTheme } from "../store/slices/uiSlice";
import { logout } from "../store/slices/authSlice";
import { NAV_ITEMS } from "../constants";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useAppSelector((state) => state.ui);
  const user = useAppSelector((state) => state.auth.user);
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleUserAction = () => {
    if (user) {
      setIsUserMenuOpen(!isUserMenuOpen);
    } else {
      navigate("/signup");
    }
  };

  return (
    <nav className='relative border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-50 transition-colors duration-300'>
      <div className='max-w-7xl mx-auto px-4 h-20 flex items-center justify-between'>
        <Link
          to='/'
          className='text-2xl font-bold tracking-tight text-zinc-950 dark:text-white cursor-pointer'
        >
          Exclusive
        </Link>

        <div className='hidden lg:flex items-center gap-8'>
          {NAV_ITEMS.map((item) => {
            if (item.label === "Sign Up" && user) return null;
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`text-zinc-950 dark:text-zinc-200 hover:underline underline-offset-4 transition-colors ${
                  location.pathname === item.href ? "underline font-medium" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className='flex items-center gap-4 lg:gap-6'>
          <div className='hidden sm:flex items-center relative'>
            <input
              type='text'
              placeholder='What are you looking for?'
              className='bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 pr-10 rounded text-sm w-64 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-700 dark:text-zinc-200 transition-all'
            />
            <Search className='absolute right-3 w-5 h-5 text-zinc-500' />
          </div>

          <div className='flex items-center gap-4 text-zinc-950 dark:text-white'>
            <button
              onClick={() => dispatch(toggleTheme())}
              className='p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors'
            >
              {theme === "light" ? (
                <Moon className='w-6 h-6' />
              ) : (
                <Sun className='w-6 h-6' />
              )}
            </button>

            <Link
              to='/wishlist'
              className={`relative p-1 transition-colors ${
                location.pathname === "/wishlist"
                  ? "text-[#DB4444]"
                  : "hover:text-[#DB4444]"
              }`}
            >
              <Heart className='w-6 h-6' />
              {wishlistItems.length > 0 && (
                <span className='absolute -top-1 -right-1 bg-[#DB4444] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full'>
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to='/cart'
              className={`relative p-1 transition-colors ${
                location.pathname === "/cart"
                  ? "text-[#DB4444]"
                  : "hover:text-[#DB4444]"
              }`}
            >
              <ShoppingCart className='w-6 h-6' />
              {cartItems.length > 0 && (
                <span className='absolute -top-1 -right-1 bg-[#DB4444] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full'>
                  {cartItems.length}
                </span>
              )}
            </Link>

            <div className='relative' ref={userMenuRef}>
              {user && (
                <button
                  onClick={handleUserAction}
                  className={`p-1.5 rounded-full transition-all duration-300 ${
                    user && isUserMenuOpen
                      ? "bg-[#DB4444] text-white"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  }`}
                >
                  <User className='w-6 h-6' />
                </button>
              )}

              {user && isUserMenuOpen && (
                <div className='absolute right-0 mt-3 w-64 bg-black/30 backdrop-blur-2xl text-white rounded shadow-2xl overflow-hidden z-50'>
                  <div className='py-2'>
                    <button
                      onClick={() => {
                        navigate("/account");
                        setIsUserMenuOpen(false);
                      }}
                      className='w-full flex items-center gap-4 px-5 py-3 hover:bg-white/10 transition-colors text-sm text-left'
                    >
                      <User className='w-5 h-5' /> Manage My Account
                    </button>
                    <button className='w-full flex items-center gap-4 px-5 py-3 hover:bg-white/10 transition-colors text-sm text-left'>
                      <ShoppingBag className='w-5 h-5' /> My Order
                    </button>
                    <button
                      onClick={() => {
                        dispatch(logout());
                        setIsUserMenuOpen(false);
                        navigate("/");
                      }}
                      className='w-full flex items-center gap-4 px-5 py-3 hover:bg-white/10 transition-colors text-sm mt-1 border-t border-white/10 text-left'
                    >
                      <LogOut className='w-5 h-5' /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              className='lg:hidden'
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className='w-6 h-6' />
              ) : (
                <Menu className='w-6 h-6' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className='transition-all ease-in-out duration-300 lg:hidden fixed inset-0  z-40 top-0'
            onClick={() => setIsMenuOpen(false)}
          />
          {/* Menu Dropdown */}
          <div className='lg:hidden absolute top-0 left-0 right-0 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-lg z-50'>
            <div className='max-w-7xl mx-auto px-4 py-4 relative'>
              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className='absolute top-4 right-4 p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors text-zinc-950 dark:text-zinc-200'
                aria-label='Close menu'
              >
                <X className='w-5 h-5' />
              </button>

              {/* Menu Items */}
              <div className='space-y-3 pr-10'>
                {NAV_ITEMS.map((item) => {
                  if (item.label === "Sign Up" && user) return null;
                  return (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2 text-zinc-950 dark:text-zinc-200 hover:text-[#DB4444] transition-colors ${
                        location.pathname === item.href
                          ? "text-[#DB4444] font-medium"
                          : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Header;
