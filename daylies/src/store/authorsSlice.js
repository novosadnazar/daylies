import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAuthorById, getAuthors } from "../api/authors";
import { getArticles, getUserArticles } from "../api/articles";

export const fetchAuthors = createAsyncThunk(
  "authors/fetchList",
  async (
    { offset = 0, limit = 12, reset = false } = {},
    { rejectWithValue },
  ) => {
    try {
      const { items, hasMore, total } = await getAuthors({ offset, limit });
      return { items, hasMore, total, reset };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => !getState().authors.isLoading,
  },
);

export const fetchAuthorProfile = createAsyncThunk(
  "authors/fetchProfile",
  async (authorId, { rejectWithValue }) => {
    try {
      const author = await getAuthorById(authorId);
      if (!author) {
        return rejectWithValue("Автора не знайдено");
      }

      
      const byOwner = await getUserArticles({
        userId: author.id,
        offset: 0,
        limit: 100,
      });

      let authorArticles = byOwner.items;

     
      if (authorArticles.length === 0 && author.name) {
        const allArticlesRes = await getArticles({
          page: 1,
          limit: 500,
          category: "all",
        });
        authorArticles = allArticlesRes.items.filter(
          (item) => item.author.trim() === author.name.trim(),
        );
      }

      const savedCount = authorArticles.reduce(
        (sum, item) => sum + (Number(item.rate) || 0),
        0,
      );

      return {
        author,
        articles: authorArticles.slice(0, 6),
        savedCount,
      };
    } catch (error) {
      return rejectWithValue(error.message || "Помилка завантаження профілю");
    }
  },
);

const initialState = {
  items: [],
  hasMore: true,
  total: 0,
  isLoading: false,
  error: null,

  currentAuthor: null,
  currentAuthorArticles: [],
  currentAuthorSavedCount: 0,
  isProfileLoading: false,
  profileError: null,
};

const authorsSlice = createSlice({
  name: "authors",
  initialState,
  reducers: {
    resetAuthorsList(state) {
      state.items = [];
      state.hasMore = true;
      state.total = 0;
      state.error = null;
    },
    clearCurrentAuthor(state) {
      state.currentAuthor = null;
      state.currentAuthorArticles = [];
      state.currentAuthorSavedCount = 0;
      state.profileError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAuthors.fulfilled, (state, action) => {
        const { items, hasMore, total, reset } = action.payload;
        state.isLoading = false;
        state.hasMore = hasMore;
        state.total = total;

        if (reset) {
          state.items = items;
          return;
        }

        const existingIds = new Set(state.items.map((author) => author.id));
        state.items.push(
          ...items.filter((author) => !existingIds.has(author.id)),
        );
      })
      .addCase(fetchAuthors.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Щось пішло не так";
      })

      .addCase(fetchAuthorProfile.pending, (state) => {
        state.isProfileLoading = true;
        state.profileError = null;
        state.currentAuthorArticles = [];
      })
      .addCase(fetchAuthorProfile.fulfilled, (state, action) => {
        state.isProfileLoading = false;
        state.currentAuthor = action.payload.author;
        state.currentAuthorArticles = action.payload.articles;
        state.currentAuthorSavedCount = action.payload.savedCount;
      })
      .addCase(fetchAuthorProfile.rejected, (state, action) => {
        state.isProfileLoading = false;
        state.profileError = action.payload ?? "Не вдалося завантажити профіль";
      });
  },
});

export const { resetAuthorsList, clearCurrentAuthor } = authorsSlice.actions;

export const selectAuthors = (state) => state.authors.items;
export const selectAuthorsHasMore = (state) => state.authors.hasMore;
export const selectAuthorsLoading = (state) => state.authors.isLoading;
export const selectAuthorsError = (state) => state.authors.error;

export const selectCurrentAuthor = (state) => state.authors.currentAuthor;
export const selectCurrentAuthorArticles = (state) =>
  state.authors.currentAuthorArticles;
export const selectCurrentAuthorSavedCount = (state) =>
  state.authors.currentAuthorSavedCount;
export const selectAuthorProfileLoading = (state) =>
  state.authors.isProfileLoading;
export const selectAuthorProfileError = (state) => state.authors.profileError;

export default authorsSlice.reducer;
