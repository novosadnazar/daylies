import { createSlice } from "@reduxjs/toolkit";

const THEME_KEY = "daylies_theme";

export const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
  
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};


export const applyTheme = (mode) => {
  document.documentElement.setAttribute("data-theme", mode);

  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
   
  }
};

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: getInitialTheme() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export const selectTheme = (state) => state.theme.mode;

export default themeSlice.reducer;
