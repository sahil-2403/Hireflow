import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  generateApplicationInterviewKit,
  generateApplicationResumeReview,
  generateCandidateComparison,
  generateCandidateJobResumeFit,
  generateCandidateResumeInsights,
  generateJobPostAssistantSuggestions,
  generateSuggestedShortlist,
  getCandidateResumeInsights,
} from "../../api/ai.api";

const getErrorPayload = (error) => ({
  message: error.response?.data?.message || error.message || "The AI request could not be completed.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

const createAiThunk = (typePrefix, request) =>
  createAsyncThunk(typePrefix, async (args, { rejectWithValue }) => {
    try {
      return await request(args);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  });

export const fetchCandidateResumeInsights = createAiThunk(
  "ai/fetchCandidateResumeInsights",
  () => getCandidateResumeInsights(),
);

export const generateCandidateInsights = createAiThunk(
  "ai/generateCandidateInsights",
  () => generateCandidateResumeInsights(),
);

export const generateJobResumeFit = createAiThunk(
  "ai/generateJobResumeFit",
  (jobId) => generateCandidateJobResumeFit(jobId),
);

export const generateApplicationReview = createAiThunk(
  "ai/generateApplicationReview",
  (applicationId) => generateApplicationResumeReview(applicationId),
);

export const generateInterviewKit = createAiThunk(
  "ai/generateInterviewKit",
  (applicationId) => generateApplicationInterviewKit(applicationId),
);

export const generateJobPostSuggestions = createAiThunk(
  "ai/generateJobPostSuggestions",
  (jobDraft) => generateJobPostAssistantSuggestions(jobDraft),
);

export const generateJobShortlist = createAiThunk(
  "ai/generateJobShortlist",
  ({ jobId, limit }) => generateSuggestedShortlist(jobId, limit),
);

export const generateJobCandidateComparison = createAiThunk(
  "ai/generateJobCandidateComparison",
  ({ jobId, applicationIds }) =>
    generateCandidateComparison(jobId, applicationIds),
);
