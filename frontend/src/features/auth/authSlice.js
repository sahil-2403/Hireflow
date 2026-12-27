import { createSlice } from "@reduxjs/toolkit";

import {
  bootstrapAuth,
  loginUser,
  loginWithGoogle,
  registerWithGoogle,
  logoutFromServer,
} from "./authThunks";

const initialState = {
  user: null,
  status: "checking",
  bootstrapStatus: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload;
      state.status = action.payload ? "authenticated" : "unauthenticated";
      state.error = null;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.status = "unauthenticated";
      state.error = null;
    },
    updateUser: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setAuthStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.pending, (state) => {
        state.bootstrapStatus = "pending";
        state.status = "checking";
      })
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.bootstrapStatus = "fulfilled";
        state.user = action.payload || null;
        state.status = action.payload ? "authenticated" : "unauthenticated";
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.bootstrapStatus = "rejected";
        state.user = null;
        state.status = "unauthenticated";
      })
      .addCase(loginUser.pending, (state) => {
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload || null;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(registerWithGoogle.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(logoutFromServer.fulfilled, (state) => {
        state.user = null;
        state.status = "unauthenticated";
        state.error = null;
      });
  },
});

export const {
  setCredentials,
  clearCredentials,
  updateUser,
  setAuthStatus,
} = authSlice.actions;

export default authSlice.reducer;
