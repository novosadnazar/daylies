

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import articlesReducer from "./articlesSlice";
import catalogReducer from "./catalogSlice";
import profileReducer from "./profileSlice";
import savedReducer, { persistSaved } from "./savedSlice";
import authorsReducer from "./authorsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    articles: articlesReducer,
    catalog: catalogReducer,
    saved: savedReducer,
    profile: profileReducer,
    authors: authorsReducer,
  },
});

let prevSaved = store.getState().saved.byUser;

store.subscribe(() => {
  const currentSaved = store.getState().saved.byUser;
  if (currentSaved !== prevSaved) {
    prevSaved = currentSaved;
    persistSaved(currentSaved);
  }
});