import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  listManagedJobs,
  listPublicJobs,
  updateManagedJobStatus,
} from "../../api/job.api";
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

export const fetchManagedJobs = createAsyncThunk(
  "jobs/fetchManagedJobs",
  async (params, { rejectWithValue }) => {
    try {
      const result = await listManagedJobs(params);
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const changeManagedJobStatus = createAsyncThunk(
  "jobs/changeManagedJobStatus",
  async ({ jobId, status }, { rejectWithValue }) => {
    try {
      return await updateManagedJobStatus(jobId, status);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);
