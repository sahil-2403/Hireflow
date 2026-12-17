import { createSlice } from "@reduxjs/toolkit";

import { generateJobPostSuggestions } from "./aiThunks";

const initialState = {
  jobPostSuggestions: {
    data: null,
    status: "idle",
    error: null,
  },
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    clearJobPostSuggestions: (state) => {
      state.jobPostSuggestions = initialState.jobPostSuggestions;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(generateJobPostSuggestions.pending, (state) => {
        state.jobPostSuggestions.status = "loading";
        state.jobPostSuggestions.error = null;
      })
      .addCase(generateJobPostSuggestions.fulfilled, (state, action) => {
        state.jobPostSuggestions.data = action.payload;
        state.jobPostSuggestions.status = "success";
        state.jobPostSuggestions.error = null;
      })
      .addCase(generateJobPostSuggestions.rejected, (state, action) => {
        state.jobPostSuggestions.status = "error";
        state.jobPostSuggestions.error =
          action.payload || { message: "Unable to generate job-post suggestions." };
      });
  },
});

export const { clearJobPostSuggestions } = aiSlice.actions;
export const selectJobPostSuggestions = (state) => state.ai.jobPostSuggestions;

export default aiSlice.reducer;
