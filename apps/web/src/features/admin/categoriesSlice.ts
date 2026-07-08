import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as adminApi from '../../services/adminApi';

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  icon?: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface CategoryFilters {
  search?: string;
  status?: string;
  sort?: string;
  page: number;
  limit: number;
}

interface CategoryState {
  categories: Category[];
  selectedCategory: Category | null;
  selectedCategories: string[];
  filters: CategoryFilters;
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  loading: boolean;
  error: string | null;
}

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (filters: Partial<CategoryFilters>) => {
    const response = await adminApi.getCategories(filters);
    return response;
  }
);

const initialState: CategoryState = {
  categories: [],
  selectedCategory: null,
  selectedCategories: [],
  filters: {
    page: 1,
    limit: 10
  },
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 0
  },
  loading: false,
  error: null
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<CategoryFilters>>) => {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.filters.limit = action.payload;
      state.filters.page = 1;
    },
    setSelectedCategory: (state, action: PayloadAction<Category | null>) => {
      state.selectedCategory = action.payload;
    },
    toggleCategorySelection: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.selectedCategories = state.selectedCategories.includes(id)
        ? state.selectedCategories.filter((categoryId) => categoryId !== id)
        : [...state.selectedCategories, id];
    },
    selectAllCategories: (state) => {
      state.selectedCategories = state.categories.map((category) => category._id);
    },
    deselectAllCategories: (state) => {
      state.selectedCategories = [];
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data || action.payload.categories || [];
        state.pagination = action.payload.pagination || {
          total: action.payload.total || 0,
          page: state.filters.page,
          limit: state.filters.limit,
          pages: Math.ceil((action.payload.total || 0) / state.filters.limit)
        };
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch categories';
      });
  }
});

export const { setFilters, setPage, clearError } = categoriesSlice.actions;
export const { setLimit, setSelectedCategory, toggleCategorySelection, selectAllCategories, deselectAllCategories } = categoriesSlice.actions;

export default categoriesSlice.reducer;
