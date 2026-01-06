import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type View =
  | "home"
  | "auth"
  | "cart"
  | "account"
  | "checkout"
  | "wishlist"
  | "contact"
  | "product-details"
  | "about"
  | "404";

interface UIState {
  theme: "light" | "dark";
  currentView: View;
}

const initialState: UIState = {
  theme:
    (localStorage.getItem("exclusive_theme") as "light" | "dark") || "light",
  currentView: "home",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("exclusive_theme", state.theme);
    },
    setView(state, action: PayloadAction<View>) {
      state.currentView = action.payload;
      window.scrollTo(0, 0);
    },
  },
});

export const { toggleTheme, setView } = uiSlice.actions;
export default uiSlice.reducer;
