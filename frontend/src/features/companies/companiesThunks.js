import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  createCompanyProfile,
  deleteCompanyLogo,
  getMyCompany,
  updateCompanyProfile,
  listRecruiters,
  createRecruiter,
  updateRecruiterStatus,
} from "../../api/company.api";
import {
  getMyCompanyMemberProfile,
  updateMyCompanyMemberProfile,
} from "../../api/companyMember.api";

const getErrorPayload = (error) => ({
  message:
    error.response?.data?.message ||
    error.message ||
    "The request could not be completed.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
  errors: error.response?.data?.errors || [],
});

export const fetchMyCompany = createAsyncThunk(
  "companies/fetchMyCompany",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getMyCompany();
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const saveMyCompanyProfile = createAsyncThunk(
  "companies/saveMyCompanyProfile",
  async (companyData, { rejectWithValue }) => {
    try {
      return await updateCompanyProfile(companyData);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const fetchCompanyRecruiters = createAsyncThunk(
  "companies/fetchRecruiters",
  async (_, { rejectWithValue }) => {
    try {
      const result = await listRecruiters();
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const createCompanyRecruiter = createAsyncThunk(
  "companies/createRecruiter",
  async (recruiterData, { rejectWithValue }) => {
    try {
      return await createRecruiter(recruiterData);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const changeCompanyRecruiterStatus = createAsyncThunk(
  "companies/changeRecruiterStatus",
  async ({ recruiterId, isActive }, { rejectWithValue }) => {
    try {
      return {
        recruiterId,
        isActive,
        result: await updateRecruiterStatus(recruiterId, isActive),
      };
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const fetchMyCompanyMemberProfile = createAsyncThunk(
  "companies/fetchMyMemberProfile",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getMyCompanyMemberProfile();
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const saveMyCompanyMemberProfile = createAsyncThunk(
  "companies/saveMyMemberProfile",
  async (profileData, { rejectWithValue }) => {
    try {
      return await updateMyCompanyMemberProfile(profileData);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const createMyCompanyProfile = createAsyncThunk(
  "companies/createMyCompanyProfile",
  async (companyData, { rejectWithValue }) => {
    try {
      return await createCompanyProfile(companyData);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);

export const removeMyCompanyLogo = createAsyncThunk(
  "companies/removeMyCompanyLogo",
  async (_, { rejectWithValue }) => {
    try {
      return await deleteCompanyLogo();
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
