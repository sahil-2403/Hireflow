const selectAuth = (state) => state.auth;

const selectCurrentUser = (state) => selectAuth(state).user;

const selectAuthStatus = (state) => selectAuth(state).status;

const selectIsAuthenticated = (state) => Boolean(selectCurrentUser(state));

const selectIsAuthInitializing = (state) =>
  selectAuthStatus(state) === "checking";

const selectCurrentUserRole = (state) => selectCurrentUser(state)?.role ?? null;

export {
  selectAuth,
  selectCurrentUser,
  selectAuthStatus,
  selectIsAuthenticated,
  selectIsAuthInitializing,
  selectCurrentUserRole,
};
