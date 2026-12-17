import { createSlice } from "@reduxjs/toolkit";

import {
  changeManagedJobStatus,
  createCompanyJob,
  fetchManagedJobById,
  fetchManagedJobs,
  fetchHomeLatestJobs,
  fetchPublicJobs,
  fetchRecommendedJobs,
  updateCompanyJob,
} from "./jobsThunks";
import {
  fetchPublicJobDetails,
  fetchRecommendedJobMatch,
} from "./jobDetailsThunks";

const initialState = {
  homeLatest: { data: [], status: "idle", error: "", currentRequestId: null },
  list: {
    data: null,
    status: "loading",
    error: "",
    recommendedMode: false,
    currentRequestId: null,
  },
  detail: { jobId: null, data: null, status: "idle", error: "", currentRequestId: null },
  match: { jobId: null, data: null, status: "idle", error: "", currentRequestId: null },
  managedJob: { jobId: null, data: null, status: "idle", error: null, currentRequestId: null },
  managed: {
    data: null,
    status: "loading",
    error: null,
    currentRequestId: null,
  },
};

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    clearJobList: (state) => {
      state.list = initialState.list;
    },
    clearJobMatch: (state) => {
      state.match = initialState.match;
    },
    clearManagedJob: (state) => {
      state.managedJob = initialState.managedJob;
    },
  },
  extraReducers: (builder) => {
    const addListCases = (thunk, recommendedMode) => {
      builder
        .addCase(thunk.pending, (state, action) => {
          state.list.status = "loading";
          state.list.error = "";
          state.list.currentRequestId = action.meta.requestId;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          if (state.list.currentRequestId !== action.meta.requestId) return;
          state.list.data = action.payload;
          state.list.status = "success";
          state.list.error = "";
          state.list.recommendedMode = recommendedMode;
          state.list.currentRequestId = null;
        })
        .addCase(thunk.rejected, (state, action) => {
          if (state.list.currentRequestId !== action.meta.requestId) return;
          state.list.status = "error";
          state.list.error =
            action.payload || "Unable to load jobs. Please try again.";
          state.list.currentRequestId = null;
        });
    };

    addListCases(fetchPublicJobs, false);
    addListCases(fetchRecommendedJobs, true);

    builder
      .addCase(fetchHomeLatestJobs.pending, (state, action) => {
        state.homeLatest.status = "loading";
        state.homeLatest.error = "";
        state.homeLatest.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchHomeLatestJobs.fulfilled, (state, action) => {
        if (state.homeLatest.currentRequestId !== action.meta.requestId) return;
        state.homeLatest.data = action.payload;
        state.homeLatest.status = "success";
        state.homeLatest.error = "";
        state.homeLatest.currentRequestId = null;
      })
      .addCase(fetchHomeLatestJobs.rejected, (state, action) => {
        if (state.homeLatest.currentRequestId !== action.meta.requestId) return;
        state.homeLatest.status = "error";
        state.homeLatest.error = action.payload || "Unable to load latest jobs.";
        state.homeLatest.currentRequestId = null;
      })
      .addCase(fetchManagedJobs.pending, (state, action) => {
        state.managed.status = "loading";
        state.managed.error = null;
        state.managed.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchManagedJobs.fulfilled, (state, action) => {
        if (state.managed.currentRequestId !== action.meta.requestId) return;
        state.managed.data = action.payload;
        state.managed.status = "success";
        state.managed.error = null;
        state.managed.currentRequestId = null;
      })
      .addCase(fetchManagedJobs.rejected, (state, action) => {
        if (state.managed.currentRequestId !== action.meta.requestId) return;
        state.managed.status = "error";
        state.managed.error = action.payload || { message: "Unable to load managed jobs." };
        state.managed.currentRequestId = null;
      })
      .addCase(fetchManagedJobById.pending, (state, action) => {
        state.managedJob = { jobId: action.meta.arg, data: null, status: "loading", error: null, currentRequestId: action.meta.requestId };
      })
      .addCase(fetchManagedJobById.fulfilled, (state, action) => {
        if (state.managedJob.currentRequestId !== action.meta.requestId) return;
        state.managedJob.data = action.payload;
        state.managedJob.currentRequestId = null;
        state.managedJob.status = "success";
      })
      .addCase(fetchManagedJobById.rejected, (state, action) => {
        if (state.managedJob.currentRequestId !== action.meta.requestId) return;
        state.managedJob.status = "error";
        state.managedJob.currentRequestId = null;
        state.managedJob.error = action.payload || { message: "Unable to load this job." };
      })
      .addCase(createCompanyJob.pending, (state) => {
        state.managedJob.status = "saving";
        state.managedJob.error = null;
      })
      .addCase(createCompanyJob.fulfilled, (state) => {
        state.managedJob.status = "saved";
      })
      .addCase(createCompanyJob.rejected, (state, action) => {
        state.managedJob.status = "error";
        state.managedJob.error = action.payload || { message: "Unable to create job." };
      })
      .addCase(updateCompanyJob.pending, (state) => {
        state.managedJob.status = "saving";
        state.managedJob.error = null;
      })
      .addCase(updateCompanyJob.fulfilled, (state) => {
        state.managedJob.status = "saved";
      })
      .addCase(updateCompanyJob.rejected, (state, action) => {
        state.managedJob.status = "error";
        state.managedJob.error = action.payload || { message: "Unable to update job." };
      })
      .addCase(changeManagedJobStatus.rejected, (state, action) => {
        state.managed.error = action.payload || { message: "Unable to update job status." };
      });

    builder
      .addCase(fetchPublicJobDetails.pending, (state, action) => {
        state.detail = {
          jobId: action.meta.arg,
          data: state.detail.jobId === action.meta.arg ? state.detail.data : null,
          status: "loading",
          error: "",
          currentRequestId: action.meta.requestId,
        };
      })
      .addCase(fetchPublicJobDetails.fulfilled, (state, action) => {
        if (state.detail.currentRequestId !== action.meta.requestId) return;
        state.detail.data = action.payload.job;
        state.detail.status = "success";
        state.detail.error = "";
        state.detail.currentRequestId = null;
      })
      .addCase(fetchPublicJobDetails.rejected, (state, action) => {
        if (state.detail.currentRequestId !== action.meta.requestId) return;
        state.detail.data = null;
        state.detail.status = "error";
        state.detail.error = action.payload?.message || "Unable to load this job.";
        state.detail.currentRequestId = null;
      })
      .addCase(fetchRecommendedJobMatch.pending, (state, action) => {
        state.match = {
          jobId: action.meta.arg,
          data: state.match.jobId === action.meta.arg ? state.match.data : null,
          status: "loading",
          error: "",
          currentRequestId: action.meta.requestId,
        };
      })
      .addCase(fetchRecommendedJobMatch.fulfilled, (state, action) => {
        if (state.match.currentRequestId !== action.meta.requestId) return;
        state.match.data = action.payload.match;
        state.match.status = "success";
        state.match.error = "";
        state.match.currentRequestId = null;
      })
      .addCase(fetchRecommendedJobMatch.rejected, (state, action) => {
        if (state.match.currentRequestId !== action.meta.requestId) return;
        state.match.data = null;
        state.match.status = "error";
        state.match.error = action.payload?.message || "Unable to load job match.";
        state.match.currentRequestId = null;
      });
  },
});

export const { clearJobList, clearJobMatch, clearManagedJob } = jobsSlice.actions;

export const selectJobList = (state) => state.jobs.list;
export const selectHomeLatestJobs = (state) => state.jobs.homeLatest;
export const selectManagedJobs = (state) => state.jobs.managed;
export const selectManagedJob = (state) => state.jobs.managedJob;

export default jobsSlice.reducer;
