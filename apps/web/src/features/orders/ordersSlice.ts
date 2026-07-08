import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  cancelOrderRequest,
  fetchMyOrders,
  fetchOrderById,
  reorderOrderRequest,
  type OrderQueryParams
} from '../../services/ordersApi';
import type { OrderStatus, PaymentMethod, PaymentStatus } from './orderUtils';

export type OrderProduct = {
  id: string;
  title: string;
  slug: string;
  category?: string;
  image?: string;
  price: number;
  salePrice?: number;
  stock?: number;
};

export type OrderItem = {
  id: string;
  title: string;
  sku?: string;
  image?: string;
  price: number;
  quantity: number;
  subtotal: number;
  product?: OrderProduct | null;
};

export type ShippingAddress = {
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

export type OrderUser = {
  id?: string;
  name: string;
  email: string;
  phone?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  invoiceNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  shippingAmount: number;
  totalAmount: number;
  shippingAddress: ShippingAddress;
  trackingNumber?: string;
  courierName?: string;
  shipmentDate?: string;
  estimatedDelivery?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
  user?: OrderUser;
  items: OrderItem[];
};

export type OrdersListResponse = {
  orders: Order[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type OrderFilters = {
  search: string;
  status: 'all' | OrderStatus;
  sort: 'latest' | 'oldest' | 'highest' | 'lowest';
  page: number;
  limit: number;
};

export type ReorderResponse = {
  order: Order;
  availableItems: Array<{
    id: string;
    title: string;
    slug: string;
    price: number;
    quantity: number;
    image: string;
    category?: string;
    stock?: number;
  }>;
  unavailableItems: Array<{
    productId: string;
    title: string;
    reason: string;
  }>;
};

const normalizeError = (error: unknown) => {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    return response?.data?.message || 'Something went wrong';
  }
  return 'Something went wrong';
};

export const loadMyOrders = createAsyncThunk<OrdersListResponse, OrderFilters>(
  'orders/loadMyOrders',
  async (filters, { rejectWithValue }) => {
    try {
      return await fetchMyOrders(filters as OrderQueryParams);
    } catch (error) {
      return rejectWithValue(normalizeError(error));
    }
  }
);

export const loadOrderById = createAsyncThunk<Order, string>(
  'orders/loadOrderById',
  async (orderId, { rejectWithValue }) => {
    try {
      return await fetchOrderById(orderId);
    } catch (error) {
      return rejectWithValue(normalizeError(error));
    }
  }
);

export const cancelOrder = createAsyncThunk<Order, { orderId: string; reason: string }>(
  'orders/cancelOrder',
  async ({ orderId, reason }, { rejectWithValue }) => {
    try {
      return await cancelOrderRequest(orderId, reason);
    } catch (error) {
      return rejectWithValue(normalizeError(error));
    }
  }
);

export const reorderOrder = createAsyncThunk<ReorderResponse, string>(
  'orders/reorderOrder',
  async (orderId, { rejectWithValue }) => {
    try {
      return await reorderOrderRequest(orderId);
    } catch (error) {
      return rejectWithValue(normalizeError(error));
    }
  }
);

type OrdersState = {
  items: Order[];
  selectedOrder: Order | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  listLoading: boolean;
  detailLoading: boolean;
  actionLoading: boolean;
  error: string | null;
};

const initialState: OrdersState = {
  items: [],
  selectedOrder: null,
  total: 0,
  page: 1,
  limit: 6,
  totalPages: 1,
  listLoading: false,
  detailLoading: false,
  actionLoading: false,
  error: null
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearSelectedOrder(state) {
      state.selectedOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadMyOrders.pending, (state) => {
        state.listLoading = true;
        state.error = null;
      })
      .addCase(loadMyOrders.fulfilled, (state, action) => {
        state.listLoading = false;
        state.items = action.payload.orders;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(loadMyOrders.rejected, (state, action) => {
        state.listLoading = false;
        state.error = String(action.payload ?? action.error.message ?? 'Failed to load orders');
      })
      .addCase(loadOrderById.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(loadOrderById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(loadOrderById.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = String(action.payload ?? action.error.message ?? 'Failed to load order');
      })
      .addCase(cancelOrder.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.selectedOrder = action.payload;
        state.items = state.items.map((order) => (order.id === action.payload.id ? action.payload : order));
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = String(action.payload ?? action.error.message ?? 'Failed to cancel order');
      })
      .addCase(reorderOrder.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(reorderOrder.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(reorderOrder.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = String(action.payload ?? action.error.message ?? 'Failed to reorder');
      });
  }
});

export const { clearSelectedOrder } = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;
