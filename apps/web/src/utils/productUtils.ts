// Utility functions for product management

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const calculateDiscount = (originalPrice: number, salePrice: number): number => {
  if (originalPrice <= 0) return 0;
  const discount = Math.round(((originalPrice - salePrice) / originalPrice) * 100);
  return Math.max(0, discount);
};

export const validateProductForm = (formData: any): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!formData.title?.trim()) errors.title = 'Product name is required';
  if (!formData.sku?.trim()) errors.sku = 'SKU is required';
  if (!formData.category) errors.category = 'Category is required';
  if (!formData.price || formData.price <= 0) errors.price = 'Valid price is required';
  if (!formData.stock || formData.stock < 0) errors.stock = 'Valid stock quantity is required';
  if (!formData.description?.trim()) errors.description = 'Description is required';

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const formatPriceForDisplay = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    'active': 'text-green-700 bg-green-100',
    'draft': 'text-blue-700 bg-blue-100',
    'out_of_stock': 'text-orange-700 bg-orange-100',
    'hidden': 'text-gray-700 bg-gray-100'
  };
  return colors[status] || 'text-gray-700 bg-gray-100';
};

export const getStockColor = (stock: number, lowStockAlert: number = 5): string => {
  if (stock === 0) return 'text-red-700 bg-red-100';
  if (stock <= lowStockAlert) return 'text-orange-700 bg-orange-100';
  return 'text-green-700 bg-green-100';
};
