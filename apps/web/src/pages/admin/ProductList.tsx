import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiFilter, FiEye, FiDownload, FiCopy, FiChevronUp, FiChevronDown, FiRefreshCw } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { 
  fetchProducts, 
  setFilters, 
  setPage, 
  setLimit,
  toggleProductSelection,
  selectAllProducts,
  deselectAllProducts
} from '../../features/admin/productsSlice';
import { fetchCategories } from '../../features/admin/categoriesSlice';
import { RootState, AppDispatch } from '../../store';
import * as adminApi from '../../services/adminApi';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const ProductList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { products, filters, pagination, loading, selectedProducts } = useSelector(
    (state: RootState) => state.adminProducts
  );
  const { categories } = useSelector((state: RootState) => state.adminCategories);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [permanent, setPermanent] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [bulkCategoryId, setBulkCategoryId] = useState('');
  const [subcategories, setSubcategories] = useState<any[]>([]);

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    dispatch(fetchCategories({ page: 1, limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    let mounted = true;
    adminApi.getSubcategories({ page: 1, limit: 500 })
      .then((response) => {
        if (mounted) setSubcategories(response?.data || response?.subcategories || []);
      })
      .catch(() => {
        if (mounted) setSubcategories([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSearch = (value: string) => {
    dispatch(setFilters({ search: value }));
  };

  const handleStatusFilter = (status: string) => {
    dispatch(setFilters({ status: status || undefined }));
  };

  const handleCategoryFilter = (category: string) => {
    dispatch(setFilters({ category: category || undefined }));
  };

  const handleBulkCategoryChange = async () => {
    if (!bulkCategoryId) return;
    try {
      await adminApi.bulkUpdateProductCategory(selectedProducts, bulkCategoryId);
      toast.success(`${selectedProducts.length} products moved`);
      setBulkCategoryId('');
      dispatch(deselectAllProducts());
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to change product category');
    }
  };

  const handlePriceFilter = (min: string, max: string) => {
    dispatch(setFilters({ 
      priceMin: min ? Number(min) : undefined,
      priceMax: max ? Number(max) : undefined
    }));
  };

  const handleSort = (sortBy: string) => {
    dispatch(setFilters({ sort: sortBy }));
  };

  const handleDelete = async (id: string) => {
    try {
      await adminApi.deleteProduct(id);
      toast.success('Product deleted successfully');
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleBulkDelete = async () => {
    try {
      await adminApi.bulkDeleteProducts(selectedProducts, permanent);
      toast.success(`${selectedProducts.length} products deleted`);
      setShowDeleteModal(false);
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to delete products');
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      await adminApi.duplicateProduct(id);
      toast.success('Product duplicated successfully');
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to duplicate product');
    }
  };

  const handleChangeStatus = async (id: string, status: string) => {
    try {
      const statuses = ['active', 'draft', 'out_of_stock', 'hidden'];
      const nextStatus = statuses[(statuses.indexOf(status) + 1) % statuses.length];
      await adminApi.changeProductStatus(id, nextStatus);
      toast.success('Product status updated');
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleBulkStatusUpdate = async (status: string) => {
    try {
      await adminApi.bulkUpdateProductStatus(selectedProducts, status);
      toast.success(`${selectedProducts.length} products updated`);
      dispatch(deselectAllProducts());
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to update products');
    }
  };

  const handleBulkMarkFeatured = async (featured: boolean) => {
    try {
      await adminApi.bulkMarkProductFeatured(selectedProducts, featured);
      toast.success(`${selectedProducts.length} products ${featured ? 'marked as featured' : 'unmarked as featured'}`);
      dispatch(deselectAllProducts());
      dispatch(fetchProducts(filters));
    } catch (error) {
      toast.error('Failed to update products');
    }
  };

  const handleExportCSV = async () => {
    try {
      const blob = await adminApi.exportProductsCSV();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `products-${Date.now()}.csv`;
      a.click();
      toast.success('Products exported as CSV');
    } catch (error) {
      toast.error('Failed to export products');
    }
  };

  const handleExportExcel = async () => {
    try {
      const csvBlob = await adminApi.exportProductsCSV();
      const blob = new Blob([csvBlob], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `products-${Date.now()}.xls`;
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success('Products exported for Excel');
    } catch (error) {
      toast.error('Failed to export products');
    }
  };

  const handlePrintExport = () => {
    window.print();
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      dispatch(deselectAllProducts());
    } else {
      dispatch(selectAllProducts());
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#374151]">Products</h1>
          <p className="text-[#9CA3AF] mt-1">Manage your product inventory ({pagination.total} total)</p>
        </div>
        <button 
          onClick={() => navigate('/admin/products/add')}
          className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#B89120] transition-all duration-200"
        >
          <FiPlus className="h-5 w-5" />
          Add Product
        </button>
      </div>

      {/* Search and Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search by product name, SKU, or certificate number..."
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-[14px] border border-[#E5E7EB] pl-12 pr-4 py-3 text-sm text-[#374151] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-all"
            />
          </div>

          {/* Quick Filters and Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors"
            >
              <FiFilter className="h-4 w-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            {selectedProducts.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#C9A227] bg-[#FEF5E7] px-3 py-1 rounded-full">
                  {selectedProducts.length} selected
                </span>
              </div>
            )}
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 pt-4 border-t border-[#E5E7EB]">
              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Status</label>
                <select
                  onChange={(e) => handleStatusFilter(e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="out_of_stock">Out of Stock</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Category</label>
                <select
                  onChange={(e) => handleCategoryFilter(e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Categories</option>
                  {categories?.map((cat: any) => (
                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Subcategory</label>
                <select
                  value={filters.subcategory || ''}
                  onChange={(e) => dispatch(setFilters({ subcategory: e.target.value || undefined }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Subcategories</option>
                  {subcategories.map((subcat: any) => (
                    <option key={subcat._id} value={subcat._id}>{subcat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Stock</label>
                <select
                  value={filters.stock || ''}
                  onChange={(e) => dispatch(setFilters({ stock: e.target.value || undefined }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Stock</option>
                  <option value="available">Available</option>
                  <option value="low">Low Stock</option>
                  <option value="out">Out of Stock</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Featured</label>
                <select
                  value={filters.featured || ''}
                  onChange={(e) => dispatch(setFilters({ featured: e.target.value || undefined }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Products</option>
                  <option value="true">Featured Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Best Seller</label>
                <select
                  value={filters.bestSeller || ''}
                  onChange={(e) => dispatch(setFilters({ bestSeller: e.target.value || undefined }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Products</option>
                  <option value="true">Best Sellers Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Sort By</label>
                <select
                  onChange={(e) => handleSort(e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="-createdAt">Newest First</option>
                  <option value="createdAt">Oldest First</option>
                  <option value="title">Name A-Z</option>
                  <option value="-title">Name Z-A</option>
                  <option value="price">Price Low-High</option>
                  <option value="-price">Price High-Low</option>
                  <option value="-stock">Stock High-Low</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-2">Items Per Page</label>
                <select
                  value={filters.limit}
                  onChange={(e) => dispatch(setLimit(Number(e.target.value)))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>

              <div className="xl:col-span-2">
                <label className="block text-xs font-medium text-[#374151] mb-2">Price Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={filters.priceMin ?? ''}
                    onChange={(e) => handlePriceFilter(e.target.value, filters.priceMax ? String(filters.priceMax) : '')}
                    className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={filters.priceMax ?? ''}
                    onChange={(e) => handlePriceFilter(filters.priceMin ? String(filters.priceMin) : '', e.target.value)}
                    className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E5E7EB]">
              <span className="text-sm font-medium text-[#374151]">Bulk Actions:</span>
              <button
                onClick={() => handleBulkStatusUpdate('active')}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
              >
                Activate
              </button>
              <button
                onClick={() => handleBulkStatusUpdate('hidden')}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                Deactivate
              </button>
              <button
                onClick={() => handleBulkMarkFeatured(true)}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition-colors"
              >
                Mark Featured
              </button>
              <button
                onClick={() => handleBulkMarkFeatured(false)}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition-colors"
              >
                Unmark Featured
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
              >
                Delete
              </button>
              <select
                value={bulkCategoryId}
                onChange={(e) => setBulkCategoryId(e.target.value)}
                className="rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-xs font-medium text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
              >
                <option value="">Change Category</option>
                {categories?.map((cat: any) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
              <button
                onClick={handleBulkCategoryChange}
                disabled={!bulkCategoryId}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-[#FEF5E7] text-[#8A6D1F] hover:bg-[#F7E8BD] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
              >
                Apply Category
              </button>
              <button
                onClick={handleExportCSV}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors flex items-center gap-1"
              >
                <FiDownload className="h-3 w-3" />
                CSV
              </button>
              <button
                onClick={handleExportExcel}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors flex items-center gap-1"
              >
                <FiDownload className="h-3 w-3" />
                Excel
              </button>
              <button
                onClick={handlePrintExport}
                className="px-3 py-2 text-xs font-medium rounded-[10px] bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors flex items-center gap-1"
              >
                <FiDownload className="h-3 w-3" />
                PDF
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Products Table */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        {loading && products.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A227] mx-auto mb-4"></div>
              <p className="text-[#9CA3AF]">Loading products...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-[#9CA3AF] text-lg">No products found</p>
              <p className="text-[#9CA3AF] text-sm mt-1">Try adjusting your filters</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1320px]">
              <thead className="bg-gradient-to-r from-[#FEF5E7] to-[#F8F3E8] border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedProducts.length === products.length && products.length > 0}
                      onChange={handleSelectAll}
                      className="h-4 w-4 rounded border-[#E5E7EB] text-[#C9A227] focus:ring-[#C9A227] cursor-pointer"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">SKU</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Subcategory</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Discount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Featured</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Best Seller</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Created</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#374151] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-[#F8F3E8] transition-colors duration-150">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product._id)}
                        onChange={() => dispatch(toggleProductSelection(product._id))}
                        className="h-4 w-4 rounded border-[#E5E7EB] text-[#C9A227] focus:ring-[#C9A227] cursor-pointer"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {product.images?.[0] && (
                          <img
                            src={product.images[0].url}
                            alt={product.title}
                            className="h-10 w-10 rounded-lg object-cover border border-[#E5E7EB]"
                          />
                        )}
                        <div>
                          <p className="font-medium text-[#374151] line-clamp-1">{product.title}</p>
                          <p className="text-xs text-[#9CA3AF]">{product._id.slice(0, 8)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#374151] font-medium">{product.sku}</td>
                    <td className="px-6 py-4 text-sm text-[#374151]">{product.category?.name || '-'}</td>
                    <td className="px-6 py-4 text-sm text-[#374151]">{product.subcategory?.name || '-'}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#374151]">
                      <div>
                        ₹{product.price.toLocaleString()}
                        {product.salePrice && (
                          <p className="text-xs text-[#9CA3AF] line-through">₹{product.salePrice.toLocaleString()}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#374151]">
                      {product.salePrice ? currency.format(product.salePrice) : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        product.stock <= 3 ? 'bg-red-100 text-red-700' :
                        product.stock <= 10 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        product.status === 'active' ? 'bg-green-100 text-green-700' :
                        product.status === 'draft' ? 'bg-blue-100 text-blue-700' :
                        product.status === 'out_of_stock' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.isFeatured ? (
                        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#C9A227] text-white text-xs font-bold">✓</span>
                      ) : (
                        <span className="text-[#9CA3AF]">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.isBestSeller ? (
                        <span className="inline-flex items-center justify-center rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-bold text-[#8A6D1F]">Yes</span>
                      ) : (
                        <span className="text-[#9CA3AF]">No</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#9CA3AF]">
                      {new Date(product.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => navigate(`/admin/products/${product._id}`)}
                          className="p-2 text-[#374151] hover:bg-[#F0EAE0] rounded-lg transition-colors"
                          title="View"
                        >
                          <FiEye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/products/${product._id}/edit`)}
                          className="p-2 text-[#374151] hover:bg-[#F0EAE0] rounded-lg transition-colors"
                          title="Edit"
                        >
                          <FiEdit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDuplicate(product._id)}
                          className="p-2 text-[#374151] hover:bg-[#F0EAE0] rounded-lg transition-colors"
                          title="Duplicate"
                        >
                          <FiCopy className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleChangeStatus(product._id, product.status)}
                          className="p-2 text-[#374151] hover:bg-[#F0EAE0] rounded-lg transition-colors"
                          title="Change status"
                        >
                          <FiRefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => { setDeleteId(product._id); setShowDeleteModal(true); }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.total > 0 && (
          <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4 bg-[#F8F3E8]">
            <p className="text-sm text-[#9CA3AF]">
              Showing {((filters.page - 1) * filters.limit) + 1} to {Math.min(filters.page * filters.limit, pagination.total)} of {pagination.total} products
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(setPage(Math.max(1, filters.page - 1)))}
                disabled={filters.page === 1}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FiChevronUp className="h-4 w-4" />
              </button>
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => dispatch(setPage(page))}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    filters.page === page
                      ? 'bg-[#C9A227] text-white'
                      : 'border border-[#E5E7EB] text-[#374151] hover:bg-white'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => dispatch(setPage(Math.min(pagination.pages, filters.page + 1)))}
                disabled={filters.page === pagination.pages}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FiChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-bold text-[#374151] mb-2">Delete Product(s)?</h3>
            <p className="text-[#9CA3AF] mb-6">
              {deleteId ? 'Are you sure you want to delete this product?' : `Are you sure you want to delete ${selectedProducts.length} product(s)?`}
            </p>
            <div className="space-y-2 mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={!permanent}
                  onChange={() => setPermanent(false)}
                  className="w-4 h-4 text-[#C9A227]"
                />
                <span className="text-sm text-[#374151]">Soft Delete (can be recovered)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={permanent}
                  onChange={() => setPermanent(true)}
                  className="w-4 h-4 text-[#C9A227]"
                />
                <span className="text-sm text-[#374151]">Permanent Delete</span>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setShowDeleteModal(false); setDeleteId(null); }}
                className="flex-1 rounded-[12px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (deleteId) {
                    handleDelete(deleteId);
                    setDeleteId(null);
                  } else {
                    handleBulkDelete();
                  }
                  setShowDeleteModal(false);
                }}
                className="flex-1 rounded-[12px] bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
