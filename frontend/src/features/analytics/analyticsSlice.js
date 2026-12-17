import { createSlice } from "@reduxjs/toolkit";

import {
  fetchCompanyHiringFunnel,
  fetchCompanyOverview,
  fetchCompanyTopApplicants,
  fetchCompanyTopJobs,
} from "./analyticsThunks";

const createSectionState = (data = null) => ({
  data,
  status: "loading",
  error: null,
  currentRequestId: null,
});

const initialState = {
  overview: createSectionState(),
  funnel: createSectionState(),
  topJobs: createSectionState([]),
  topApplicants: createSectionState([]),
};

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const addSectionCases = (thunk, section) => {
      builder
        .addCase(thunk.pending, (state, action) => {
          state[section].status = "loading";
          state[section].error = null;
          state[section].currentRequestId = action.meta.requestId;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          if (state[section].currentRequestId !== action.meta.requestId) return;
          state[section].data = action.payload;
          state[section].status = "success";
          state[section].error = null;
          state[section].currentRequestId = null;
        })
        .addCase(thunk.rejected, (state, action) => {
          if (state[section].currentRequestId !== action.meta.requestId) return;
          state[section].status = "error";
          state[section].error =
            action.payload || { message: "Unable to load company analytics." };
          state[section].currentRequestId = null;
        });
    };

    addSectionCases(fetchCompanyOverview, "overview");
    addSectionCases(fetchCompanyHiringFunnel, "funnel");
    addSectionCases(fetchCompanyTopJobs, "topJobs");
    addSectionCases(fetchCompanyTopApplicants, "topApplicants");
  },
});

export const selectCompanyOverview = (state) => state.analytics.overview;
export const selectCompanyHiringFunnel = (state) => state.analytics.funnel;
export const selectCompanyTopJobs = (state) => state.analytics.topJobs;
export const selectCompanyTopApplicants = (state) =>
  state.analytics.topApplicants;

export default analyticsSlice.reducer;
