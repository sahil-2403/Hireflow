import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getCompanyHiringFunnel,
  getCompanyOverview,
  getCompanyTopApplicants,
  getCompanyTopJobs,
} from "../../api/analytics.api";

const getErrorPayload = (error) => ({
  message:
    error.response?.data?.message ||
    error.message ||
    "Unable to load company analytics.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

const createAnalyticsThunk = (type, apiCall) =>
  createAsyncThunk(type, async (params, { rejectWithValue }) => {
    try {
      const result = await apiCall(params);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  });

export const fetchCompanyOverview = createAnalyticsThunk(
  "analytics/fetchCompanyOverview",
  getCompanyOverview,
);

export const fetchCompanyHiringFunnel = createAnalyticsThunk(
  "analytics/fetchCompanyHiringFunnel",
  getCompanyHiringFunnel,
);

export const fetchCompanyTopJobs = createAnalyticsThunk(
  "analytics/fetchCompanyTopJobs",
  (params = { limit: 5 }) => getCompanyTopJobs(params),
);

export const fetchCompanyTopApplicants = createAnalyticsThunk(
  "analytics/fetchCompanyTopApplicants",
  (params = { limit: 5 }) => getCompanyTopApplicants(params),
);
