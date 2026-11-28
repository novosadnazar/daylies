import { createSlice } from "@reduxjs/toolkit";
import { getSessionUser } from "../api/auth";


const sessionUser = getSessionUser();

const initialState = {
  isAuthenticated: Boolean(sessionUser),
  user: sessionUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    clearUser(state) {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
