import { createSlice } from "@reduxjs/toolkit";

import {
  fetchMyApplications,
  fetchMyApplicationSummary,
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
      });
  },
});

export const { clearMyApplications } = applicationsSlice.actions;

export const selectMyApplications = (state) => state.applications.mine;
export const selectMyApplicationSummary = (state) =>
  state.applications.mySummary;

export default applicationsSlice.reducer;
