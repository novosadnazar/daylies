import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "daylies_saved";
const EMPTY = [];

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
};

export const persistSaved = (byUser) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(byUser));
};

const savedSlice = createSlice({
  name: "saved",

  initialState: {
    byUser: load(),
  },

  reducers: {
    toggleSaved(state, action) {
      const { userId, articleId } = action.payload;

      const list = state.byUser[userId] ?? [];

      state.byUser[userId] = list.includes(articleId)
        ? list.filter((id) => id !== articleId)
        : [...list, articleId];
    },
  },
});

export const { toggleSaved } = savedSlice.actions;

export const selectSavedIds = (state) =>
  state.saved.byUser[state.auth.user?.id] ?? EMPTY;

export default savedSlice.reducer;
