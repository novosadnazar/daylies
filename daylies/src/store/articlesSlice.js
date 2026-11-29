import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getArticles } from "../api/articles";


export const fetchArticles = createAsyncThunk(
  "articles/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await getArticles();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  items: [],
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
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Щось пішло не так";
      });
  },
});


export const selectArticles = (state) => state.articles.items;
export const selectArticlesLoading = (state) => state.articles.isLoading;
export const selectArticlesError = (state) => state.articles.error;
export const selectArticleById = (id) => (state) =>
  state.articles.items.find((article) => String(article.id) === String(id));

export default articlesSlice.reducer;
