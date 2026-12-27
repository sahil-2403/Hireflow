import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getManagedJobApplicationDetails,
  listManagedApplicationJobs,
  listManagedJobApplications,
  updateManagedApplicationStatus,
  getMyApplicationSummary,
  listMyApplications,
  applyToJob,
} from "../../api/application.api";

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Unable to load applications. Please try again.";

export const fetchMyApplications = createAsyncThunk(
  "applications/fetchMine",
  async (params = {}, { rejectWithValue }) => {
    try {
      const result = await listMyApplications(params);
      return {
        data: result.data,
        query: {
          page: params.page || 1,
          status: params.status || "",
        },
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchMyApplicationSummary = createAsyncThunk(
  "applications/fetchMySummary",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getMyApplicationSummary();
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const getCompanyErrorPayload = (error) => ({
  message:
    error.response?.data?.message ||
    error.message ||
    "Unable to load company applications.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

export const fetchManagedApplicationJobs = createAsyncThunk(
  "applications/fetchManagedJobs",
  async (params, { rejectWithValue }) => {
    try {
      const result = await listManagedApplicationJobs(params);
      return result.data;
    } catch (error) {
      return rejectWithValue(getCompanyErrorPayload(error));
    }
  },
);

export const fetchManagedJobApplications = createAsyncThunk(
  "applications/fetchManagedJobApplications",
  async ({ jobId, params }, { rejectWithValue }) => {
    try {
      const result = await listManagedJobApplications(jobId, params);
      return { jobId, data: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        ...getCompanyErrorPayload(error),
      });
    }
  },
);

export const fetchManagedApplicationDetails = createAsyncThunk(
  "applications/fetchManagedApplicationDetails",
  async ({ jobId, applicationId }, { rejectWithValue }) => {
    try {
      const result = await getManagedJobApplicationDetails(jobId, applicationId);
      return { jobId, applicationId, data: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        applicationId,
        ...getCompanyErrorPayload(error),
      });
    }
  },
);

export const changeManagedApplicationStatus = createAsyncThunk(
  "applications/changeManagedApplicationStatus",
  async ({ applicationId, status }, { rejectWithValue }) => {
    try {
      return await updateManagedApplicationStatus(applicationId, status);
    } catch (error) {
      return rejectWithValue(getCompanyErrorPayload(error));
    }
  },
);

export const submitJobApplication = createAsyncThunk(
  "applications/submitJobApplication",
  async ({ jobId, applicationData }, { rejectWithValue }) => {
    try {
      return await applyToJob(jobId, applicationData);
    } catch (error) {
      return rejectWithValue(getCompanyErrorPayload(error));
    }
  },
);
