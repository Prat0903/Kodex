import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../config/axiosInstance";

export let loginAction = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      let res = await axiosInstance.post("auth/login", credentials);
      return res;
    } catch (error) {
      return thunkAPI.rejectWithValue("Login Failed!!");
    }
  },
);
