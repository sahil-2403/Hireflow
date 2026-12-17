import { createAsyncThunk } from "@reduxjs/toolkit";

import { getPublicJobById } from "../../api/job.api";
import { getRecommendedJobMatch } from "../../api/recommendation.api";

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Unable to load this job. Please try again.";

export const fetchPublicJobDetails = createAsyncThunk(
  "jobs/fetchPublicJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getPublicJobById(jobId);
      return { jobId, job: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        message: getErrorMessage(error),
      });
    }
  },
);

export const fetchRecommendedJobMatch = createAsyncThunk(
  "jobs/fetchRecommendedJobMatch",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getRecommendedJobMatch(jobId);
      return { jobId, match: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        message: getErrorMessage(error),
      });
    }
  },
);
