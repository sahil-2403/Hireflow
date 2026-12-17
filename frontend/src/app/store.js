import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import jobsReducer from "../features/jobs/jobsSlice";
import applicationsReducer from "../features/applications/applicationsSlice";
import candidatesReducer from "../features/candidates/candidatesSlice";
import analyticsReducer from "../features/analytics/analyticsSlice";
import companiesReducer from "../features/companies/companiesSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobsReducer,
    applications: applicationsReducer,
    candidates: candidatesReducer,
    analytics: analyticsReducer,
    companies: companiesReducer,
  },
});

export default store;
