import { createSlice } from "@reduxjs/toolkit";

import {
  fetchMyCandidateProfile,
  saveCandidateProfile,
} from "./candidatesThunks";

const initialState = {
  myProfile: {
    data: null,
    status: "loading",
    error: "",
    statusCode: null,
    currentRequestId: null,
  },
};

const candidatesSlice = createSlice({
  name: "candidates",
  initialState,
  reducers: {
    setMyCandidateProfile: (state, action) => {
      state.myProfile.data = action.payload;
      state.myProfile.status = "success";
      state.myProfile.error = "";
      state.myProfile.statusCode = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyCandidateProfile.pending, (state, action) => {
        state.myProfile.status = "loading";
        state.myProfile.error = "";
        state.myProfile.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchMyCandidateProfile.fulfilled, (state, action) => {
        if (state.myProfile.currentRequestId !== action.meta.requestId) return;
        state.myProfile.data = action.payload;
        state.myProfile.status = "success";
        state.myProfile.error = "";
        state.myProfile.statusCode = null;
        state.myProfile.currentRequestId = null;
      })
      .addCase(saveCandidateProfile.fulfilled, (state, action) => {
        state.myProfile.data = action.payload.data;
        state.myProfile.status = "success";
        state.myProfile.error = "";
        state.myProfile.statusCode = null;
      })
      .addCase(fetchMyCandidateProfile.rejected, (state, action) => {
        if (state.myProfile.currentRequestId !== action.meta.requestId) return;
        state.myProfile.status =
          action.payload?.statusCode === 404 ? "missing" : "error";
        state.myProfile.error =
          action.payload?.message || "Unable to load your profile.";
        state.myProfile.statusCode = action.payload?.statusCode || null;
        state.myProfile.currentRequestId = null;
      });
  },
});

export const { setMyCandidateProfile } = candidatesSlice.actions;
export const selectMyCandidateProfile = (state) => state.candidates.myProfile;

export default candidatesSlice.reducer;
