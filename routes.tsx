import React from "react";
import { Routes, Route, useParams } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import AccountPage from "./pages/AccountPage";
import CheckoutPage from "./pages/CheckoutPage";
import WishlistPage from "./pages/WishlistPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import AuthPage from "./pages/AuthPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Product } from "./types";
import { FLASH_SALES, BEST_SELLING, EXPLORE_PRODUCTS } from "./constants";

// Barcha productlarni bitta array'ga birlashtirish
const ALL_PRODUCTS = [...FLASH_SALES, ...BEST_SELLING, ...EXPLORE_PRODUCTS];

interface AppRoutesProps {
  user: any;
  onNavigate: (view: string) => void;
  onViewProduct: (product: Product) => void;
  onUpdateUser: (user: any) => void;
  navigate: (path: string) => void;
}

const AppRoutes: React.FC<AppRoutesProps> = ({
  user,
  onNavigate,
  onViewProduct,
  onUpdateUser,
  navigate,
}) => {
  // Product Details Wrapper Component
  const ProductDetailsWrapper: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = ALL_PRODUCTS.find((p) => p.id === id) || null;

    return (
      <ProductDetailsPage
        product={product}
        onViewDetails={onViewProduct}
        onNavigate={onNavigate}
      />
    );
  };

  return (
    <Routes>
      <Route path='/' element={<HomePage onViewProduct={onViewProduct} />} />
      <Route path='/cart' element={<CartPage onNavigate={onNavigate} />} />
      <Route
        path='/account'
        element={
          <AccountPage
            onNavigate={onNavigate}
            user={user}
            onUpdateUser={onUpdateUser}
          />
        }
      />
      <Route
        path='/checkout'
        element={<CheckoutPage onNavigate={onNavigate} user={user} />}
      />
      <Route
        path='/wishlist'
        element={
          <WishlistPage onNavigate={onNavigate} onViewDetails={onViewProduct} />
        }
      />
      <Route
        path='/contact'
        element={<ContactPage onNavigate={onNavigate} />}
      />
      <Route path='/about' element={<AboutPage onNavigate={onNavigate} />} />
      <Route path='/product/:id' element={<ProductDetailsWrapper />} />
      <Route
        path='/signup'
        element={<AuthPage onAuthSuccess={() => navigate("/")} />}
      />
      <Route path='*' element={<NotFoundPage onNavigate={onNavigate} />} />
    </Routes>
  );
};

export default AppRoutes;
