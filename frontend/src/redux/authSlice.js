import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  user: null,
  loading: true,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    // Login Success
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      state.loading = false;
    },

    // Logout
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.loading = false;
    },

    // Loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Restore Session
    restoreSession: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      state.loading = false;
    },
  },
});

export const {
  login,
  logout,
  setLoading,
  restoreSession,
} = authSlice.actions;

export default authSlice.reducer;