import { createSlice } from "@reduxjs/toolkit";

import {
  fetchMyApplications,
  fetchMyApplicationSummary,
  fetchManagedApplicationJobs,
  fetchManagedJobApplications,
  fetchManagedApplicationDetails,
  changeManagedApplicationStatus,
} from "./applicationsThunks";

const initialState = {
  mine: {
    data: null,
    status: "loading",
    error: "",
    successfulQuery: null,
    currentRequestId: null,
  },
  mySummary: {
    data: null,
    status: "loading",
    error: "",
    currentRequestId: null,
  },
  managedJobs: { data: null, status: "loading", error: null, currentRequestId: null },
  managedJobApplications: {
    jobId: null, data: null, status: "idle", error: null, currentRequestId: null,
  },
  managedApplicationDetails: {
    jobId: null, applicationId: null, data: null, status: "idle", error: null, currentRequestId: null,
  },
};

const applicationsSlice = createSlice({
  name: "applications",
  initialState,
  reducers: {
    clearMyApplications: (state) => {
      state.mine = initialState.mine;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyApplications.pending, (state, action) => {
        state.mine.status = "loading";
        state.mine.error = "";
        state.mine.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        if (state.mine.currentRequestId !== action.meta.requestId) return;
        state.mine.data = action.payload.data;
        state.mine.status = "success";
        state.mine.error = "";
        state.mine.successfulQuery = action.payload.query;
        state.mine.currentRequestId = null;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        if (state.mine.currentRequestId !== action.meta.requestId) return;
        state.mine.status = "error";
        state.mine.error =
          action.payload || "Unable to load applications. Please try again.";
        state.mine.currentRequestId = null;
      })
      .addCase(fetchMyApplicationSummary.pending, (state, action) => {
        state.mySummary.status = "loading";
        state.mySummary.error = "";
        state.mySummary.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchMyApplicationSummary.fulfilled, (state, action) => {
        if (state.mySummary.currentRequestId !== action.meta.requestId) return;
        state.mySummary.data = action.payload;
        state.mySummary.status = "success";
        state.mySummary.error = "";
        state.mySummary.currentRequestId = null;
      })
      .addCase(fetchMyApplicationSummary.rejected, (state, action) => {
        if (state.mySummary.currentRequestId !== action.meta.requestId) return;
        state.mySummary.status = "error";
        state.mySummary.error =
          action.payload || "Unable to load your application summary.";
        state.mySummary.currentRequestId = null;
      })
      .addCase(fetchManagedApplicationJobs.pending, (state, action) => {
        state.managedJobs.status = "loading";
        state.managedJobs.error = null;
        state.managedJobs.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchManagedApplicationJobs.fulfilled, (state, action) => {
        if (state.managedJobs.currentRequestId !== action.meta.requestId) return;
        state.managedJobs.data = action.payload;
        state.managedJobs.status = "success";
        state.managedJobs.error = null;
        state.managedJobs.currentRequestId = null;
      })
      .addCase(fetchManagedApplicationJobs.rejected, (state, action) => {
        if (state.managedJobs.currentRequestId !== action.meta.requestId) return;
        state.managedJobs.status = "error";
        state.managedJobs.error = action.payload || { message: "Unable to load application groups." };
        state.managedJobs.currentRequestId = null;
      })
      .addCase(fetchManagedJobApplications.pending, (state, action) => {
        state.managedJobApplications = {
          jobId: action.meta.arg.jobId,
          data: state.managedJobApplications.jobId === action.meta.arg.jobId ? state.managedJobApplications.data : null,
          status: "loading", error: null, currentRequestId: action.meta.requestId,
        };
      })
      .addCase(fetchManagedJobApplications.fulfilled, (state, action) => {
        if (state.managedJobApplications.currentRequestId !== action.meta.requestId) return;
        state.managedJobApplications.data = action.payload.data;
        state.managedJobApplications.status = "success";
        state.managedJobApplications.error = null;
        state.managedJobApplications.currentRequestId = null;
      })
      .addCase(fetchManagedJobApplications.rejected, (state, action) => {
        if (state.managedJobApplications.currentRequestId !== action.meta.requestId) return;
        state.managedJobApplications.status = "error";
        state.managedJobApplications.error = action.payload || { message: "Unable to load job applicants." };
        state.managedJobApplications.currentRequestId = null;
      })
      .addCase(fetchManagedApplicationDetails.pending, (state, action) => {
        state.managedApplicationDetails = {
          jobId: action.meta.arg.jobId,
          applicationId: action.meta.arg.applicationId,
          data: state.managedApplicationDetails.applicationId === action.meta.arg.applicationId ? state.managedApplicationDetails.data : null,
          status: "loading", error: null, currentRequestId: action.meta.requestId,
        };
      })
      .addCase(fetchManagedApplicationDetails.fulfilled, (state, action) => {
        if (state.managedApplicationDetails.currentRequestId !== action.meta.requestId) return;
        state.managedApplicationDetails.data = action.payload.data;
        state.managedApplicationDetails.status = "success";
        state.managedApplicationDetails.error = null;
        state.managedApplicationDetails.currentRequestId = null;
      })
      .addCase(fetchManagedApplicationDetails.rejected, (state, action) => {
        if (state.managedApplicationDetails.currentRequestId !== action.meta.requestId) return;
        state.managedApplicationDetails.status = "error";
        state.managedApplicationDetails.error = action.payload || { message: "Unable to load application details." };
        state.managedApplicationDetails.currentRequestId = null;
      })
      .addCase(changeManagedApplicationStatus.fulfilled, (state) => {
        state.managedApplicationDetails.status = "loading";
      });
  },
});

export const { clearMyApplications } = applicationsSlice.actions;

export const selectMyApplications = (state) => state.applications.mine;
export const selectMyApplicationSummary = (state) =>
  state.applications.mySummary;
export const selectManagedApplicationJobs = (state) => state.applications.managedJobs;
export const selectManagedJobApplications = (state) => state.applications.managedJobApplications;
export const selectManagedApplicationDetails = (state) => state.applications.managedApplicationDetails;

export default applicationsSlice.reducer;
