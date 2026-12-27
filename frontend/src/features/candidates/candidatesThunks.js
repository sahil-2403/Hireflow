import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  createCandidateProfile,
  getMyCandidateProfile,
  updateCandidateProfile,
} from "../../api/candidate.api";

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

export const saveCandidateProfile = createAsyncThunk(
  "candidates/saveMyProfile",
  async ({ mode, profileData }, { rejectWithValue }) => {
    try {
      const result =
        mode === "edit"
          ? await updateCandidateProfile(profileData)
          : await createCandidateProfile(profileData);
      return result;
    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to save your profile.",
        statusCode: error.response?.data?.statusCode || error.response?.status,
      });
    }
  },
);
