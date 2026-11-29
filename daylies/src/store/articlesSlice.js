

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getArticles } from "../api/articles";


export const fetchArticles = createAsyncThunk(
  "articles/fetchPage",
  async (page, { rejectWithValue }) => {
    try {
      const { items, hasMore } = await getArticles({ page });
      return { items, page, hasMore };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {

    condition: (_, { getState }) => !getState().articles.isLoading,
  },
);

const initialState = {
  items: [],
  page: 0,
  hasMore: true, 
  isLoading: false,
  error: null,
};

const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        const { items, page, hasMore } = action.payload;

        
        const existingIds = new Set(state.items.map((article) => article.id));
        state.items.push(
          ...items.filter((article) => !existingIds.has(article.id)),
        );

        state.page = page;
        state.isLoading = false;
        
        state.hasMore = hasMore;
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Щось пішло не так";
      });
  },
});


export const selectArticles = (state) => state.articles.items;
export const selectArticlesPage = (state) => state.articles.page;
export const selectArticlesHasMore = (state) => state.articles.hasMore;
export const selectArticlesLoading = (state) => state.articles.isLoading;
export const selectArticlesError = (state) => state.articles.error;
export const selectArticleById = (id) => (state) =>
  state.articles.items.find((article) => String(article.id) === String(id));

export default articlesSlice.reducer;