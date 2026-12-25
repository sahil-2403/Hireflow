import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  listManagedJobs,
  listPublicJobs,
  getManagedJobById,
  createManagedJob,
  updateManagedJob,
  updateManagedJobStatus,
  getPublicJobById,
} from "../../api/job.api";
import {
  listRecommendedJobs,
  getRecommendedJobMatch,
} from "../../api/recommendation.api";

const getErrorMessage = (error, fallback = "Unable to load jobs. Please try again.") =>
  error.response?.data?.message || error.message || fallback;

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


export const fetchManagedJobById = createAsyncThunk(
  "jobs/fetchManagedJobById",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getManagedJobById(jobId);
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const createCompanyJob = createAsyncThunk(
  "jobs/createCompanyJob",
  async (jobData, { rejectWithValue }) => {
    try {
      return await createManagedJob(jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const updateCompanyJob = createAsyncThunk(
  "jobs/updateCompanyJob",
  async ({ jobId, jobData }, { rejectWithValue }) => {
    try {
      return await updateManagedJob(jobId, jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const fetchHomeLatestJobs = createAsyncThunk(
  "jobs/fetchHomeLatestJobs",
  async (_, { rejectWithValue }) => {
    try {
      const result = await listPublicJobs({
        page: 1,
        limit: 3,
        sortBy: "createdAt",
        order: "desc",
      });
      return result.data?.jobs ?? [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchPublicJobDetails = createAsyncThunk(
  "jobs/fetchPublicJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getPublicJobById(jobId);
      return { jobId, job: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  listManagedJobs,
  listPublicJobs,
  getManagedJobById,
  createManagedJob,
  updateManagedJob,
  updateManagedJobStatus,
  getPublicJobById,
} from "../../api/job.api";
import {
  listRecommendedJobs,
  getRecommendedJobMatch,
} from "../../api/recommendation.api";

const getErrorMessage = (error, fallback = "Unable to load jobs. Please try again.") =>
  error.response?.data?.message || error.message || fallback;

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
        message: getErrorMessage(error, "Unable to load this job. Please try again."),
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


export const fetchManagedJobById = createAsyncThunk(
  "jobs/fetchManagedJobById",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getManagedJobById(jobId);
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const createCompanyJob = createAsyncThunk(
  "jobs/createCompanyJob",
  async (jobData, { rejectWithValue }) => {
    try {
      return await createManagedJob(jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const updateCompanyJob = createAsyncThunk(
  "jobs/updateCompanyJob",
  async ({ jobId, jobData }, { rejectWithValue }) => {
    try {
      return await updateManagedJob(jobId, jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const fetchHomeLatestJobs = createAsyncThunk(
  "jobs/fetchHomeLatestJobs",
  async (_, { rejectWithValue }) => {
    try {
      const result = await listPublicJobs({
        page: 1,
        limit: 3,
        sortBy: "createdAt",
        order: "desc",
      });
      return result.data?.jobs ?? [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchPublicJobDetails = createAsyncThunk(
  "jobs/fetchPublicJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getPublicJobById(jobId);
      return { jobId, job: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        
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
        import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  listManagedJobs,
  listPublicJobs,
  getManagedJobById,
  createManagedJob,
  updateManagedJob,
  updateManagedJobStatus,
  getPublicJobById,
} from "../../api/job.api";
import {
  listRecommendedJobs,
  getRecommendedJobMatch,
} from "../../api/recommendation.api";

const getErrorMessage = (error, fallback = "Unable to load jobs. Please try again.") =>
  error.response?.data?.message || error.message || fallback;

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
        message: getErrorMessage(error, "Unable to load this job. Please try again."),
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


export const fetchManagedJobById = createAsyncThunk(
  "jobs/fetchManagedJobById",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getManagedJobById(jobId);
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const createCompanyJob = createAsyncThunk(
  "jobs/createCompanyJob",
  async (jobData, { rejectWithValue }) => {
    try {
      return await createManagedJob(jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const updateCompanyJob = createAsyncThunk(
  "jobs/updateCompanyJob",
  async ({ jobId, jobData }, { rejectWithValue }) => {
    try {
      return await updateManagedJob(jobId, jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const fetchHomeLatestJobs = createAsyncThunk(
  "jobs/fetchHomeLatestJobs",
  async (_, { rejectWithValue }) => {
    try {
      const result = await listPublicJobs({
        page: 1,
        limit: 3,
        sortBy: "createdAt",
        order: "desc",
      });
      return result.data?.jobs ?? [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchPublicJobDetails = createAsyncThunk(
  "jobs/fetchPublicJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getPublicJobById(jobId);
      return { jobId, job: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  listManagedJobs,
  listPublicJobs,
  getManagedJobById,
  createManagedJob,
  updateManagedJob,
  updateManagedJobStatus,
  getPublicJobById,
} from "../../api/job.api";
import {
  listRecommendedJobs,
  getRecommendedJobMatch,
} from "../../api/recommendation.api";

const getErrorMessage = (error, fallback = "Unable to load jobs. Please try again.") =>
  error.response?.data?.message || error.message || fallback;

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
        message: getErrorMessage(error, "Unable to load this job. Please try again."),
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


export const fetchManagedJobById = createAsyncThunk(
  "jobs/fetchManagedJobById",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getManagedJobById(jobId);
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const createCompanyJob = createAsyncThunk(
  "jobs/createCompanyJob",
  async (jobData, { rejectWithValue }) => {
    try {
      return await createManagedJob(jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const updateCompanyJob = createAsyncThunk(
  "jobs/updateCompanyJob",
  async ({ jobId, jobData }, { rejectWithValue }) => {
    try {
      return await updateManagedJob(jobId, jobData);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error),
        statusCode: error.response?.data?.statusCode || error.response?.status || null,
      });
    }
  },
);

export const fetchHomeLatestJobs = createAsyncThunk(
  "jobs/fetchHomeLatestJobs",
  async (_, { rejectWithValue }) => {
    try {
      const result = await listPublicJobs({
        page: 1,
        limit: 3,
        sortBy: "createdAt",
        order: "desc",
      });
      return result.data?.jobs ?? [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchPublicJobDetails = createAsyncThunk(
  "jobs/fetchPublicJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      const result = await getPublicJobById(jobId);
      return { jobId, job: result.data };
    } catch (error) {
      return rejectWithValue({
        jobId,
        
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
        
      });
    }
  },
);
