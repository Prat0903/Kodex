import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let loginUser = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      let res = await axios.post("https://dummyjson.com/auth/login", data);
      localStorage.setItem("accessToken", res.data.accessToken);
      return res;
    } catch (error) {
      return thunkAPI.rejectWithValue("Login failed!!");
    }
  },
);
