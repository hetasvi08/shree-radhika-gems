import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// Dashboard Stats
export const getDashboardStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data;
};

// Products
export const getProducts = async (params?: any) => {
  const response = await api.get('/admin/products', { params });
  return response.data;
};

export const getProductById = async (id: string) => {
  const response = await api.get(`/admin/products/${id}`);
  return response.data;
};

export const createProduct = async (formData: FormData) => {
  const response = await api.post('/admin/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateProduct = async (id: string, formData: FormData) => {
  const response = await api.put(`/admin/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteProduct = async (id: string) => {
  const response = await api.delete(`/admin/products/${id}`);
  return response.data;
};

export const deleteProducts = async (ids: string[]) => {
  const response = await api.delete('/admin/products', { data: { ids } });
  return response.data;
};

export const duplicateProduct = async (id: string) => {
  const response = await api.post(`/admin/products/${id}/duplicate`);
  return response.data;
};

export const changeProductStatus = async (id: string, status: string) => {
  const response = await api.put(`/admin/products/${id}/status`, { status });
  return response.data;
};

export const bulkDeleteProducts = async (ids: string[], permanent?: boolean) => {
  const response = await api.post('/admin/products/bulk/delete', { ids, permanent });
  return response.data;
};

export const bulkUpdateProductStatus = async (ids: string[], status: string) => {
  const response = await api.post('/admin/products/bulk/status', { ids, status });
  return response.data;
};

export const bulkMarkProductFeatured = async (ids: string[], featured: boolean) => {
  const response = await api.post('/admin/products/bulk/featured', { ids, featured });
  return response.data;
};

export const bulkUpdateProductCategory = async (ids: string[], categoryId: string) => {
  const response = await api.post('/admin/products/bulk/category', { ids, categoryId });
  return response.data;
};

export const exportProductsCSV = async () => {
  const response = await api.get('/admin/products/export/csv', {
    responseType: 'blob'
  });
  return response.data;
};

export const exportProductsJSON = async () => {
  const response = await api.get('/admin/products/export/json');
  return response.data;
};

export const getProductAnalytics = async (params?: any) => {
  const response = await api.get('/admin/products/analytics/overview', { params });
  return response.data;
};

// Categories
export const getCategories = async (params?: any) => {
  const response = await api.get('/admin/categories', { params });
  return response.data;
};

export const getCategoryById = async (id: string) => {
  const response = await api.get(`/admin/categories/${id}`);
  return response.data;
};

export const createCategory = async (formData: FormData) => {
  const response = await api.post('/admin/categories', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateCategory = async (id: string, data: any) => {
  const response = await api.put(`/admin/categories/${id}`, data);
  return response.data;
};

export const updateCategoryWithImage = async (id: string, formData: FormData) => {
  const response = await api.put(`/admin/categories/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteCategory = async (id: string) => {
  const response = await api.delete(`/admin/categories/${id}`);
  return response.data;
};

export const getCategoryProducts = async (id: string, params?: any) => {
  const response = await api.get(`/admin/categories/${id}/products`, { params });
  return response.data;
};

// Subcategories
export const getSubcategories = async (params?: any) => {
  const response = await api.get('/admin/subcategories', { params });
  return response.data;
};

export const getSubcategoryById = async (id: string) => {
  const response = await api.get(`/admin/subcategories/${id}`);
  return response.data;
};

export const createSubcategory = async (formData: FormData) => {
  const response = await api.post('/admin/subcategories', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateSubcategory = async (id: string, formData: FormData) => {
  const response = await api.put(`/admin/subcategories/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteSubcategory = async (id: string) => {
  const response = await api.delete(`/admin/subcategories/${id}`);
  return response.data;
};

// Orders
export const getOrders = async (params?: any) => {
  const response = await api.get('/admin/orders', { params });
  return response.data;
};

export const updateOrderStatus = async (id: string, status: string) => {
  const response = await api.put(`/admin/orders/${id}/status`, { status });
  return response.data;
};

// Customers
export const getCustomers = async (params?: any) => {
  const response = await api.get('/admin/customers', { params });
  return response.data;
};

export const updateCustomerBlockStatus = async (id: string, isBlocked: boolean) => {
  const response = await api.put(`/admin/customers/${id}/block`, { isBlocked });
  return response.data;
};

// Certificates
export const getCertificates = async (params?: any) => {
  const response = await api.get('/admin/certificates', { params });
  return response.data;
};

// Consultations
export const getConsultations = async (params?: any) => {
  const response = await api.get('/admin/consultations', { params });
  return response.data;
};

export const updateConsultationStatus = async (id: string, status: string) => {
  const response = await api.put(`/admin/consultations/${id}/status`, { status });
  return response.data;
};

// Blog
export const getBlogs = async (params?: any) => {
  const response = await api.get('/admin/blog', { params });
  return response.data;
};

export const createBlog = async (formData: FormData) => {
  const response = await api.post('/admin/blog', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateBlog = async (id: string, data: any) => {
  const response = await api.put(`/admin/blog/${id}`, data);
  return response.data;
};

export const deleteBlog = async (id: string) => {
  const response = await api.delete(`/admin/blog/${id}`);
  return response.data;
};

// Reviews
export const getReviews = async (params?: any) => {
  const response = await api.get('/admin/reviews', { params });
  return response.data;
};

export const updateReviewStatus = async (id: string, status: string) => {
  const response = await api.put(`/admin/reviews/${id}/status`, { status });
  return response.data;
};

export const deleteReview = async (id: string) => {
  const response = await api.delete(`/admin/reviews/${id}`);
  return response.data;
};

// Coupons
export const getCoupons = async (params?: any) => {
  const response = await api.get('/admin/coupons', { params });
  return response.data;
};

export const createCoupon = async (data: any) => {
  const response = await api.post('/admin/coupons', data);
  return response.data;
};

export const updateCoupon = async (id: string, data: any) => {
  const response = await api.put(`/admin/coupons/${id}`, data);
  return response.data;
};

export const deleteCoupon = async (id: string) => {
  const response = await api.delete(`/admin/coupons/${id}`);
  return response.data;
};

// Settings
export const getSettings = async () => {
  const response = await api.get('/admin/settings');
  return response.data;
};

export const updateSettings = async (data: any) => {
  const response = await api.put('/admin/settings', data);
  return response.data;
};

export default api;
