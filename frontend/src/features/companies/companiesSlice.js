import { createSlice } from "@reduxjs/toolkit";

import isCompanyOwnerProfileMissingError from "../../utils/isCompanyOwnerProfileMissingError";
import isCompanyProfileMissingError from "../../utils/isCompanyProfileMissingError";

import {
  changeCompanyRecruiterStatus,
  createMyCompanyProfile,
  createCompanyRecruiter,
  fetchCompanyRecruiters,
  fetchMyCompany,
  removeMyCompanyLogo,
  fetchMyCompanyMemberProfile,
  saveMyCompanyMemberProfile,
  saveMyCompanyProfile,
} from "./companiesThunks";

const createRequestState = (data = null) => ({
  data,
  status: "loading",
  error: null,
  currentRequestId: null,
});

const initialState = {
  profile: createRequestState(),
  recruiters: createRequestState([]),
  memberProfile: createRequestState(),
};

const companiesSlice = createSlice({
  name: "companies",
  initialState,
  reducers: {
    setMyCompanyProfile: (state, action) => {
      state.profile.data = action.payload;
      state.profile.status = "success";
      state.profile.error = null;
    },
    setMyCompanyMemberProfile: (state, action) => {
      state.memberProfile.data = action.payload;
      state.memberProfile.status = "success";
      state.memberProfile.error = null;
    },
  },
  extraReducers: (builder) => {
    const addRequestCases = (thunk, section, getPayload = (payload) => payload) => {
      builder
        .addCase(thunk.pending, (state, action) => {
          state[section].status = "loading";
          state[section].error = null;
          state[section].currentRequestId = action.meta.requestId;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          if (state[section].currentRequestId !== action.meta.requestId) return;
          state[section].data = getPayload(action.payload);
          state[section].status = "success";
          state[section].error = null;
          state[section].currentRequestId = null;
        })
        .addCase(thunk.rejected, (state, action) => {
          if (state[section].currentRequestId !== action.meta.requestId) return;
          state[section].status = "error";
          state[section].error =
            action.payload || { message: "The request could not be completed." };
          state[section].currentRequestId = null;
        });
    };

    addRequestCases(fetchCompanyRecruiters, "recruiters");

    builder
      .addCase(fetchMyCompany.pending, (state, action) => {
        state.profile.status = "loading";
        state.profile.error = null;
        state.profile.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchMyCompany.fulfilled, (state, action) => {
        if (state.profile.currentRequestId !== action.meta.requestId) return;
        state.profile.data = action.payload;
        state.profile.status = "success";
        state.profile.error = null;
        state.profile.currentRequestId = null;
      })
      .addCase(fetchMyCompany.rejected, (state, action) => {
        if (state.profile.currentRequestId !== action.meta.requestId) return;
        state.profile.status = action.payload?.statusCode === 404 ? "missing" : "error";
        state.profile.error = action.payload || { message: "Unable to load company profile." };
        state.profile.currentRequestId = null;
      })
      .addCase(fetchMyCompanyMemberProfile.pending, (state, action) => {
        state.memberProfile.status = "loading";
        state.memberProfile.error = null;
        state.memberProfile.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchMyCompanyMemberProfile.fulfilled, (state, action) => {
        if (state.memberProfile.currentRequestId !== action.meta.requestId) return;
        state.memberProfile.data = action.payload;
        state.memberProfile.status = "success";
        state.memberProfile.error = null;
        state.memberProfile.currentRequestId = null;
      })
      .addCase(fetchMyCompanyMemberProfile.rejected, (state, action) => {
        if (state.memberProfile.currentRequestId !== action.meta.requestId) return;
        state.memberProfile.status = isCompanyProfileMissingError(action.payload)
          ? "company-missing"
          : isCompanyOwnerProfileMissingError(action.payload)
            ? "missing"
            : "error";
        state.memberProfile.error = action.payload || { message: "Unable to load member profile." };
        state.memberProfile.currentRequestId = null;
      })
      .addCase(saveMyCompanyMemberProfile.fulfilled, (state, action) => {
        state.memberProfile.data = action.payload.data;
        state.memberProfile.status = "success";
        state.memberProfile.error = null;
      })
      .addCase(createMyCompanyProfile.fulfilled, (state, action) => {
        state.profile.data = action.payload.data;
        state.profile.status = "success";
        state.profile.error = null;
      })
      .addCase(saveMyCompanyProfile.fulfilled, (state, action) => {
        state.profile.data = action.payload.data;
        state.profile.status = "success";
        state.profile.error = null;
      })
      .addCase(removeMyCompanyLogo.fulfilled, (state, action) => {
        state.profile.data = action.payload.data;
        state.profile.status = "success";
        state.profile.error = null;
      })
      .addCase(createCompanyRecruiter.fulfilled, (state, action) => {
        if (Array.isArray(state.recruiters.data) && action.payload?.data) {
          state.recruiters.data = [...state.recruiters.data, action.payload.data];
        }
      })
      .addCase(changeCompanyRecruiterStatus.fulfilled, (state, action) => {
        const recruiterId = action.payload.recruiterId;
        const recruiter = state.recruiters.data?.find((item) =>
          [item._id, item.id, item.userId?._id, item.userId?.id].includes(recruiterId),
        );
        if (recruiter) recruiter.isActive = action.payload.isActive;
      });
  },
});

export const { setMyCompanyProfile, setMyCompanyMemberProfile } =
  companiesSlice.actions;

export const selectMyCompanyProfile = (state) => state.companies.profile;
export const selectCompanyRecruiters = (state) => state.companies.recruiters;
export const selectMyCompanyMemberProfile = (state) => state.companies.memberProfile;

export default companiesSlice.reducer;
