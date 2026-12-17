import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsAuthInitializing,
} from "../features/auth/authSelectors";
import {
  clearCredentials,
  setCredentials,
  updateUser as updateUserAction,
} from "../features/auth/authSlice";

const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitializing = useSelector(selectIsAuthInitializing);

  const signIn = useCallback(
    (userData) => dispatch(setCredentials(userData)),
    [dispatch],
  );

  const signOut = useCallback(
    () => dispatch(clearCredentials()),
    [dispatch],
  );

  const updateUser = useCallback(
    (userData) => dispatch(updateUserAction(userData)),
    [dispatch],
  );

  return {
    user,
    isAuthenticated,
    isInitializing,
    signIn,
    signOut,
    updateUser,
  };
};

export default useAuth;
