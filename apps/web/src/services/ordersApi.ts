import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const loadAccessToken = () => {
  if (typeof window === 'undefined') return '';

  try {
    const auth = localStorage.getItem('auth');
    if (auth) {
      const parsed = JSON.parse(auth);
      return parsed.accessToken || '';
    }
  } catch {
    // Ignore malformed storage
  }

  return localStorage.getItem('accessToken') || '';
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = loadAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type OrderQueryParams = {
  search?: string;
  status?: string;
  sort?: 'latest' | 'oldest' | 'highest' | 'lowest';
  page?: number;
  limit?: number;
};

export const fetchMyOrders = async (params: OrderQueryParams = {}) => {
  const response = await api.get('/orders/my-orders', { params });
  return response.data?.data;
};

export const fetchOrderById = async (orderId: string) => {
  const response = await api.get(`/orders/${orderId}`);
  return response.data?.data;
};

export const cancelOrderRequest = async (orderId: string, reason: string) => {
  const response = await api.put(`/orders/${orderId}/cancel`, { reason });
  return response.data?.data;
};

export const reorderOrderRequest = async (orderId: string) => {
  const response = await api.post(`/orders/${orderId}/reorder`);
  return response.data?.data;
};

export const fetchInvoiceBlob = async (orderId: string) => {
  const response = await api.get(`/orders/${orderId}/invoice`, { responseType: 'blob' });
  return response.data as Blob;
};

export default api;
