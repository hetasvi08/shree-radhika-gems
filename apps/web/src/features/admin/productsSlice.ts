import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as adminApi from '../../services/adminApi';

export interface Product {
  _id: string;
  title: string;
  slug: string;
  sku: string;
  brand?: string;
  category: { _id: string; name: string };
  subcategory?: { _id: string; name: string };
  price: number;
  salePrice?: number;
  stock: number;
  status: 'active' | 'draft' | 'out_of_stock' | 'hidden';
  isFeatured: boolean;
  isBestSeller: boolean;
  images: Array<{ url: string; alt?: string; isFeatured?: boolean }>;
  createdAt: string;
  [key: string]: any;
}

export interface ProductFormPayload {
  id?: string;
  formData: FormData;
}

export interface ProductFilters {
  search?: string;
  status?: string;
  category?: string;
  subcategory?: string;
  featured?: string;
  bestSeller?: string;
  stock?: string;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
  page: number;
  limit: number;
}

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  filters: ProductFilters;
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  loading: boolean;
  error: string | null;
  selectedProducts: string[];
}

// Thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filters: Partial<ProductFilters>) => {
    const response = await adminApi.getProducts(filters);
    return response;
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string) => {
    const response = await adminApi.getProductById(id);
    return response;
  }
);

export const createProductThunk = createAsyncThunk(
  'products/createProduct',
  async (formData: FormData) => {
    const response = await adminApi.createProduct(formData);
    return response;
  }
);

export const updateProductThunk = createAsyncThunk(
  'products/updateProduct',
  async ({ id, formData }: ProductFormPayload) => {
    const response = await adminApi.updateProduct(id as string, formData);
    return response;
  }
);

const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  filters: {
    page: 1,
    limit: 10,
    sort: '-createdAt'
  },
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 0
  },
  loading: false,
  error: null,
  selectedProducts: []
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.filters.limit = action.payload;
      state.filters.page = 1;
    },
    toggleProductSelection: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.selectedProducts.includes(id)) {
        state.selectedProducts = state.selectedProducts.filter(p => p !== id);
      } else {
        state.selectedProducts.push(id);
      }
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
    selectAllProducts: (state) => {
      state.selectedProducts = state.products.map(p => p._id);
    },
    deselectAllProducts: (state) => {
      state.selectedProducts = [];
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.data || action.payload.products || [];
        state.pagination = action.payload.pagination || {
          total: action.payload.total || 0,
          page: state.filters.page,
          limit: state.filters.limit,
          pages: Math.ceil((action.payload.total || 0) / state.filters.limit)
        };
        state.selectedProducts = [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload.data || action.payload.product || action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch product';
      })
      .addCase(createProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload.data || action.payload.product || action.payload;
      })
      .addCase(createProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create product';
      })
      .addCase(updateProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload.data || action.payload.product || action.payload;
      })
      .addCase(updateProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update product';
      });
  }
});

export const {
  setFilters,
  setPage,
  setLimit,
  toggleProductSelection,
  selectAllProducts,
  deselectAllProducts,
  clearSelectedProduct,
  clearError
} = productsSlice.actions;

export default productsSlice.reducer;
