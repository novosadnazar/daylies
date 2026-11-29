import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ALL_CATEGORIES, getArticles } from "../api/articles";


export const fetchCatalog = createAsyncThunk(
  "catalog/fetch",
  async ({ offset, limit, category }, { rejectWithValue }) => {
    try {
      const { items, hasMore } = await getArticles({ offset, limit, category });
      return { items, hasMore, category };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  items: [],
  hasMore: true,
  isInitialized: false, 
  category: ALL_CATEGORIES,
  isLoading: false,
  error: null,
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
  
    setCategory(state, action) {
      state.category = action.payload;
      state.items = [];
      state.hasMore = true;
      state.isInitialized = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalog.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCatalog.fulfilled, (state, action) => {
        const { items, hasMore, category } = action.payload;
        state.isLoading = false;

      
        if (category !== state.category) return;

       
        const existingIds = new Set(state.items.map((article) => article.id));
        state.items.push(
          ...items.filter((article) => !existingIds.has(article.id)),
        );

        state.hasMore = hasMore;
        state.isInitialized = true;
      })
      .addCase(fetchCatalog.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Щось пішло не так";
      });
  },
});

export const { setCategory } = catalogSlice.actions;

export const selectCatalogItems = (state) => state.catalog.items;
export const selectCatalogHasMore = (state) => state.catalog.hasMore;
export const selectCatalogInitialized = (state) => state.catalog.isInitialized;
export const selectCatalogCategory = (state) => state.catalog.category;
export const selectCatalogLoading = (state) => state.catalog.isLoading;
export const selectCatalogError = (state) => state.catalog.error;

export default catalogSlice.reducer;
