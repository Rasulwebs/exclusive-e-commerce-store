import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "./store/hooks";
import { setView, View } from "./store/slices/uiSlice";
import { setUser } from "./store/slices/authSlice";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRoutes from "./routes";
import { ArrowUp } from "lucide-react";
import { Product } from "./types";

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { theme, currentView } = useAppSelector((state) => state.ui);
  const user = useAppSelector((state) => state.auth.user);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      // TopBar + Header balandligi taxminan 120px (TopBar ~40px + Header ~80px)
      const headerHeight = 120;
      setShowScrollButton(window.scrollY > headerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = useNavigate();

  const handleNavigate = (view: any) => {
    // React Router navigation
    const routeMap: Record<string, string> = {
      home: "/",
      cart: "/cart",
      account: "/account",
      checkout: "/checkout",
      wishlist: "/wishlist",
      contact: "/contact",
      about: "/about",
      "product-details": "/product",
      "404": "/404",
      auth: "/signup",
    };
    const route = routeMap[view] || "/";
    navigate(route);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className='min-h-screen font-inter bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-300'>
      <TopBar />
      <Header />

      <main className='pb-24'>
        <AppRoutes
          user={user}
          onNavigate={handleNavigate}
          onViewProduct={handleViewProduct}
          onUpdateUser={(u) => dispatch(setUser(u))}
          navigate={navigate}
        />
      </main>

      <Footer />

      {showScrollButton && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className='fixed bottom-10 right-10 p-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white rounded-full shadow-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all border border-zinc-200 dark:border-zinc-700 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300'
        >
          <ArrowUp className='w-6 h-6' />
        </button>
      )}
    </div>
  );
};

export default App;
