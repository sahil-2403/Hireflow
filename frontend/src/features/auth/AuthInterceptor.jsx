import { useEffect } from "react";

import apiClient from "../../api/apiClient";
import { refreshSession } from "../../api/auth.api";
import { useAppDispatch } from "../../app/hooks";
import { bootstrapAuth } from "./authThunks";
import { clearCredentials } from "./authSlice";

let refreshSessionRequest = null;

const refreshSessionOnce = () => {
  if (!refreshSessionRequest) {
    refreshSessionRequest = refreshSession().finally(() => {
      refreshSessionRequest = null;
    });
  }

  return refreshSessionRequest;
};

const AuthInterceptor = ({ children }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(bootstrapAuth());

    const responseInterceptor = apiClient.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        const requestUrl = originalRequest?.url;

        const isRefreshRequest = requestUrl?.includes("/auth/refresh-token");
        const isLoginRequest = requestUrl?.includes("/auth/login");
        const isGoogleAuthRequest = requestUrl?.includes("/auth/google/");

        if (
          error.response?.status === 401 &&
          originalRequest &&
          !originalRequest._authRetry &&
          !isRefreshRequest &&
          !isLoginRequest &&
          !isGoogleAuthRequest
        ) {
          originalRequest._authRetry = true;

          try {
            await refreshSessionOnce();
            return apiClient(originalRequest);
          } catch (refreshError) {
            dispatch(clearCredentials());
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      },
    );

    return () => {
      apiClient.interceptors.response.eject(responseInterceptor);
    };
  }, [dispatch]);

  return children;
};

export default AuthInterceptor;
