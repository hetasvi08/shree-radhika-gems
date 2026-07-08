import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProductAnalytics } from '../../services/adminApi';

export interface Analytics {
  totalProducts: number;
  activeProducts: number;
  outOfStock: number;
  featuredProducts: number;
  bestSellers: number;
  lowStockProducts: number;
  productsByCategory: Array<{ category: string; count: number }>;
  stockReport: {
    totalStock: number;
    lowStock: number;
    outOfStock: number;
  };
  monthlyAdded: Array<{ date: string; count: number }>;
}

interface AnalyticsState {
  data: Analytics | null;
  loading: boolean;
  error: string | null;
}

export interface AnalyticsQuery {
  range?: string;
  startDate?: string;
  endDate?: string;
}

export const fetchAnalytics = createAsyncThunk<Analytics, AnalyticsQuery | undefined, { rejectValue: string }>(
  'analytics/fetchAnalytics',
  async (params, { rejectWithValue }) => {
    try {
      return await getProductAnalytics(params);
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
        error?.message ||
        'Failed to fetch analytics'
      );
    }
  }
);

const initialState: AnalyticsState = {
  data: null,
  loading: false,
  error: null
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message || 'Failed to fetch analytics';
      });
  }
});

export default analyticsSlice.reducer;
