import { createAsyncThunk } from "@reduxjs/toolkit";

import { getMyCandidateProfile } from "../../api/candidate.api";

export const fetchMyCandidateProfile = createAsyncThunk(
  "candidates/fetchMyProfile",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getMyCandidateProfile();
      return result.data;
    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to load your profile.",
        statusCode: error.response?.data?.statusCode || error.response?.status,
      });
    }
  },
);
