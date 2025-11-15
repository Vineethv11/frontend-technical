import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import type { AuthState, LoginResponse, VerifyResponse } from "./types";

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

/// LOGIN
export const loginUser = createAsyncThunk<
  LoginResponse,
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async (data, { rejectWithValue }) => {
  try {
    const res = await api.post("/login", data);
    return res.data as LoginResponse;
  } catch (err) {
    // SAFELY narrow error without using ANY
    if (typeof err === "object" && err !== null && "response" in err) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const e = err as Record<string, any>;
      return rejectWithValue(e.response?.data?.message || "Login failed");
    }
    return rejectWithValue("Login failed");
  }
});


// VERIFY
export const verifyUser = createAsyncThunk<
  VerifyResponse,
  void,
  { rejectValue: string }
>("auth/verify", async (_, { rejectWithValue }) => {
  try {
    const res = await api.get("/verify");
    return res.data as VerifyResponse;
  } catch {
    return rejectWithValue("Not authenticated");
  }
});

// LOGOUT
export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await api.post("/logout");
  return true;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // LOGIN
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.Data;
      state.token = action.payload.token;
    });

    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Login failed";
    });

    // VERIFY
    builder.addCase(verifyUser.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(verifyUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data;
      state.token = action.payload.AccessToken;
    });

    builder.addCase(verifyUser.rejected, (state) => {
      state.loading = false;
      state.user = null;
      state.token = null;
    });

    // LOGOUT
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.token = null;
    });
  },
});

export default authSlice.reducer;
