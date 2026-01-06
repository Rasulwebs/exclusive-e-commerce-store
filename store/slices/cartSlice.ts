import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../../types";

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: JSON.parse(localStorage.getItem("exclusive_cart") || "[]"),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>
    ) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ ...product, quantity });
      }
      localStorage.setItem("exclusive_cart", JSON.stringify(state.items));
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("exclusive_cart", JSON.stringify(state.items));
    },
    updateQuantity(
      state,
      action: PayloadAction<{ id: string; delta: number }>
    ) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        const newQty = item.quantity + action.payload.delta;
        if (newQty >= 1) {
          item.quantity = newQty;
          localStorage.setItem("exclusive_cart", JSON.stringify(state.items));
        }
      }
    },
    clearCart(state) {
      state.items = [];
      localStorage.removeItem("exclusive_cart");
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
