import { createAsyncThunk } from "@reduxjs/toolkit";

import { listPublicJobs } from "../../api/job.api";
import { listRecommendedJobs } from "../../api/recommendation.api";

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Unable to load jobs. Please try again.";

export const fetchPublicJobs = createAsyncThunk(
  "jobs/fetchPublicJobs",
  async (params, { rejectWithValue }) => {
    try {
      const result = await listPublicJobs(params);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchRecommendedJobs = createAsyncThunk(
  "jobs/fetchRecommendedJobs",
  async (params, { rejectWithValue }) => {
    try {
      const result = await listRecommendedJobs(params);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
