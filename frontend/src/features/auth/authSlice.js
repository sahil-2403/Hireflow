import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  status: "checking",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload;
      state.status = action.payload ? "authenticated" : "unauthenticated";
    },
    clearCredentials: (state) => {
      state.user = null;
      state.status = "unauthenticated";
    },
    updateUser: (state, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
        };
      }
    },
    setAuthStatus: (state, action) => {
      state.status = action.payload;
    },
  },
});

export const {
  setCredentials,
  clearCredentials,
  updateUser,
  setAuthStatus,
} = authSlice.actions;

export default authSlice.reducer;
