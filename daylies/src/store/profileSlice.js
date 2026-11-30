import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getSavedArticles, getUserArticles } from "../api/articles";

export const PROFILE_TABS = {
  SAVED: "saved",
  OWN: "own",
};

export const fetchProfileArticles = createAsyncThunk(
  "profile/fetchArticles",
  async ({ tab, offset, limit }, { getState, rejectWithValue }) => {
    try {
      const { auth, saved } = getState();
      const userId = auth.user?.id;

      const { items, hasMore } =
        tab === PROFILE_TABS.SAVED
          ? await getSavedArticles({
              savedIds: saved.byUser[userId] ?? [],
              offset,
              limit,
            })
          : await getUserArticles({ userId, offset, limit });

      return { items, hasMore, tab, offset };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  tab: PROFILE_TABS.SAVED,
  items: [],
  hasMore: false,
  isLoading: false,
  isInitialized: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    
    setTab(state, action) {
      state.tab = action.payload;
      state.items = [];
      state.hasMore = false;
      state.isInitialized = false;
      state.error = null;
    },
    resetProfile: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileArticles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProfileArticles.fulfilled, (state, action) => {
        const { items, hasMore, tab, offset } = action.payload;
        state.isLoading = false;

  
        if (tab !== state.tab) return;

        if (!offset) {
          state.items = items;
        } else {
          const existingIds = new Set(state.items.map((a) => a.id));
          state.items.push(...items.filter((a) => !existingIds.has(a.id)));
        }

        state.hasMore = hasMore;
        state.isInitialized = true;
      })
      .addCase(fetchProfileArticles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Щось пішло не так";
      });
  },
});

export const { setTab, resetProfile } = profileSlice.actions;

export const selectProfileTab = (state) => state.profile.tab;
export const selectProfileItems = (state) => state.profile.items;
export const selectProfileHasMore = (state) => state.profile.hasMore;
export const selectProfileLoading = (state) => state.profile.isLoading;
export const selectProfileInitialized = (state) => state.profile.isInitialized;
export const selectProfileError = (state) => state.profile.error;

export default profileSlice.reducer;
