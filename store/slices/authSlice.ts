import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  user: any | null;
}

const initialState: AuthState = {
  user: JSON.parse(
    localStorage.getItem("exclusive_user") ||
      sessionStorage.getItem("exclusive_user") ||
      "null"
  ),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<any>) {
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
      localStorage.removeItem("exclusive_user");
      sessionStorage.removeItem("exclusive_user");
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
