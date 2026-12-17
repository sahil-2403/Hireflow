import { createSlice } from "@reduxjs/toolkit";

import { fetchPublicJobs, fetchRecommendedJobs } from "./jobsThunks";

const initialState = {
  list: {
    data: null,
    status: "loading",
    error: "",
    recommendedMode: false,
  },
};

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    clearJobList: (state) => {
      state.list = initialState.list;
    },
  },
  extraReducers: (builder) => {
    const addListCases = (thunk, recommendedMode) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.list.status = "loading";
          state.list.error = "";
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.list.data = action.payload;
          state.list.status = "success";
          state.list.error = "";
          state.list.recommendedMode = recommendedMode;
        })
        .addCase(thunk.rejected, (state, action) => {
          state.list.status = "error";
          state.list.error =
            action.payload || "Unable to load jobs. Please try again.";
        });
    };

    addListCases(fetchPublicJobs, false);
    addListCases(fetchRecommendedJobs, true);
  },
});

export const { clearJobList } = jobsSlice.actions;

export const selectJobList = (state) => state.jobs.list;

export default jobsSlice.reducer;
