import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getMyApplicationSummary,
  listMyApplications,
} from "../../api/application.api";

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Unable to load applications. Please try again.";

export const fetchMyApplications = createAsyncThunk(
  "applications/fetchMine",
  async (params = {}, { rejectWithValue }) => {
    try {
      const result = await listMyApplications(params);
      return {
        data: result.data,
        query: {
          page: params.page || 1,
          status: params.status || "",
        },
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchMyApplicationSummary = createAsyncThunk(
  "applications/fetchMySummary",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getMyApplicationSummary();
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
