import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "../features/authSlice";

export let store = configureStore({
  reducer: {
    auth : authSlice.reducer
  },
});
