import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getCurrentUser,
  googleLogin,
  googleRegister,
  login,
  logout,
  logoutAllDevices,
  refreshSession,
  registerUser,
} from "../../api/auth.api";

const getRejectedPayload = (error) => ({
  message:
    error.response?.data?.message ||
    error.message ||
    "The request could not be completed.",
  errors: error.response?.data?.errors || [],
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

const getSessionUser = async () => {
  try {
    const result = await getCurrentUser();
    return result.data;
  } catch (error) {
    const requestUrl = error?.config?.url || "";
    const alreadyRefreshed = Boolean(
      error?.config?._authRetry || requestUrl.includes("/auth/refresh-token"),
    );

    if (alreadyRefreshed) {
      return null;
    }

    try {
      await refreshSession();
      const result = await getCurrentUser();
      return result.data;
    } catch {
      return null;
    }
  }
};

export const bootstrapAuth = createAsyncThunk(
  "auth/bootstrap",
  async () => getSessionUser(),
  {
    condition: (args, { getState }) => {
      return args?.force || getState().auth.bootstrapStatus === "idle";
    },
  },
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const result = await login(credentials);
      return result.data.user;
    } catch (error) {
      return rejectWithValue(getRejectedPayload(error));
    }
  },
);

export const loginWithGoogle = createAsyncThunk(
  "auth/googleLogin",
  async (credential, { rejectWithValue }) => {
    try {
      const result = await googleLogin(credential);
      return result.data.user;
    } catch (error) {
      return rejectWithValue(getRejectedPayload(error));
    }
  },
);

export const registerWithEmail = createAsyncThunk(
  "auth/register",
  async (registrationData, { rejectWithValue }) => {
    try {
      return await registerUser(registrationData);
    } catch (error) {
      return rejectWithValue(getRejectedPayload(error));
    }
  },
);

export const registerWithGoogle = createAsyncThunk(
  "auth/googleRegister",
  async (registrationData, { rejectWithValue }) => {
    try {
      const result = await googleRegister(registrationData);
      return result.data.user;
    } catch (error) {
      return rejectWithValue(getRejectedPayload(error));
    }
  },
);

export const logoutFromServer = createAsyncThunk(
  "auth/logout",
  async ({ logoutFromAllDevices = false } = {}, { rejectWithValue }) => {
    try {
      return logoutFromAllDevices ? await logoutAllDevices() : await logout();
    } catch (error) {
      return rejectWithValue(getRejectedPayload(error));
    }
  },
);
