import { createSlice } from "@reduxjs/toolkit";

import {
  fetchCandidateResumeInsights,
  generateApplicationInterviewKit,
  generateApplicationReview,
  generateCandidateInsights,
  generateJobCandidateComparison,
  generateJobPostSuggestions,
  generateJobResumeFit,
  generateJobShortlist,
} from "./aiThunks";

const aiOperations = [
  fetchCandidateResumeInsights,
  generateApplicationInterviewKit,
  generateApplicationReview,
  generateCandidateInsights,
  generateJobCandidateComparison,
  generateJobResumeFit,
  generateJobShortlist,
];

const initialState = {
  operations: {},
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
    aiOperations.forEach((operation) => {
      builder
        .addCase(operation.pending, (state, action) => {
          const key = operation.typePrefix;
          state.operations[key] = {
            status: "loading",
            error: null,
            requestId: action.meta.requestId,
          };
        })
        .addCase(operation.fulfilled, (state, action) => {
          const key = operation.typePrefix;
          if (state.operations[key]?.requestId !== action.meta.requestId) return;
          state.operations[key].status = "success";
        })
        .addCase(operation.rejected, (state, action) => {
          const key = operation.typePrefix;
          if (state.operations[key]?.requestId !== action.meta.requestId) return;
          state.operations[key].status = "error";
          state.operations[key].error =
            action.payload || { message: action.error.message || "AI request failed." };
        });
    });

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
