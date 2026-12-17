import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import jobsReducer from "../features/jobs/jobsSlice";
import applicationsReducer from "../features/applications/applicationsSlice";
import candidatesReducer from "../features/candidates/candidatesSlice";
import analyticsReducer from "../features/analytics/analyticsSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobsReducer,
    applications: applicationsReducer,
    candidates: candidatesReducer,
    analytics: analyticsReducer,
  },
});

export default store;
