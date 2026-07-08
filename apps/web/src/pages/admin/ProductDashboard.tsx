import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Copy,
  Eye,
  MoreVertical,
  ChevronDown,
  Download,
  Grid,
  List
} from 'lucide-react';
import type { RootState } from '../../store';
import {
  fetchProducts,
  fetchProductAnalytics,
  setFilters,
  toggleProductSelection,
  clearSelectedProducts,
  bulkActionProducts,
  deleteProduct,
  duplicateProduct,
  type Product
} from '../../features/admin/adminProductSlice';
import { exportToCSV, exportToExcel, exportToPDF, type ProductExportData } from '../../utils/exportUtils';

export const ProductDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error, pagination, filters, selectedProducts, analytics } = useSelector(
    (state: RootState) => state.adminProducts
  );

  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showBulkMenu, setShowBulkMenu] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 10, filters }));
    dispatch(fetchProductAnalytics());
  }, [dispatch, filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setFilters({ ...filters, search: searchTerm }));
  };

  const handleFilterChange = (key: string, value: string) => {
    dispatch(setFilters({ ...filters, [key]: value }));
  };

  const handleSort = (sortBy: string) => {
    const sortOrder = filters.sortBy === sortBy && filters.sortOrder === 'desc' ? 'asc' : 'desc';
    dispatch(setFilters({ ...filters, sortBy, sortOrder }));
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      dispatch(setFilters({ ...filters }));
      dispatch(setFilters({ ...filters, selectedProducts: products.map(p => p._id) }));
    } else {
      dispatch(clearSelectedProducts());
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const result = await dispatch(deleteProduct({ id }));
      if (deleteProduct.fulfilled.match(result)) {
        dispatch(fetchProducts({ page: 1, limit: 10, filters }));
      }
    }
  };

  const handleDuplicate = async (id: string) => {
    const result = await dispatch(duplicateProduct(id));
    if (duplicateProduct.fulfilled.match(result)) {
      dispatch(fetchProducts({ page: 1, limit: 10, filters }));
    }
  };

  const handleBulkAction = async (action: string) => {
    if (selectedProducts.length === 0) {
      alert('Please select at least one product');
      return;
    }

    if (action === 'delete' && !window.confirm(`Are you sure you want to delete ${selectedProducts.length} products?`)) {
      return;
    }

    const result = await dispatch(bulkActionProducts({ productIds: selectedProducts, action }));
    if (bulkActionProducts.fulfilled.match(result)) {
      dispatch(fetchProducts({ page: 1, limit: 10, filters }));
      setShowBulkMenu(false);
    }
  };

  const handleExport = () => {
    const exportData: ProductExportData[] = products.map(product => ({
      name: product.name,
      sku: product.sku,
      category: product.category.name,
      subcategory: product.subcategory?.name,
      originalPrice: product.originalPrice,
      salePrice: product.salePrice,
      discountPercentage: product.discountPercentage,
      stockQuantity: product.stockQuantity,
      status: product.status,
      isFeatured: product.isFeatured,
      isBestSeller: product.isBestSeller,
      createdAt: product.createdAt
    }));

    // Ask user for export format
    const format = prompt('Select export format:\n1. CSV\n2. Excel\n3. PDF\n\nEnter number (1-3):', '1');
    
    switch (format) {
      case '1':
        exportToCSV(exportData, 'products');
        break;
      case '2':
        exportToExcel(exportData, 'products');
        break;
      case '3':
        exportToPDF(exportData, 'products');
        break;
      default:
        exportToCSV(exportData, 'products');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      active: 'bg-emerald-100 text-emerald-700',
      draft: 'bg-slate-100 text-slate-700',
      out_of_stock: 'bg-red-100 text-red-700',
      hidden: 'bg-amber-100 text-amber-700'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status as keyof typeof statusStyles]}`}>
        {status.replace('_', ' ').toUpperCase()}
      </span>
    );
  };

  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A227] mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Product Management</h1>
              <p className="mt-1 text-sm text-gray-500">Manage your gemstone inventory</p>
            </div>
            <Link to="/admin/products/new">
              <button className="inline-flex items-center px-4 py-2 bg-[#C9A227] text-white rounded-xl hover:bg-[#b89122] transition-colors">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      {analytics && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Total Products</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{analytics.totalProducts}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Active</p>
              <p className="text-2xl font-semibold text-emerald-600 mt-1">{analytics.activeProducts}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Out of Stock</p>
              <p className="text-2xl font-semibold text-red-600 mt-1">{analytics.outOfStockProducts}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Featured</p>
              <p className="text-2xl font-semibold text-[#C9A227] mt-1">{analytics.featuredProducts}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Best Sellers</p>
              <p className="text-2xl font-semibold text-purple-600 mt-1">{analytics.bestSellers}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <p className="text-sm text-gray-500">Low Stock</p>
              <p className="text-2xl font-semibold text-amber-600 mt-1">{analytics.lowStockProducts}</p>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, SKU, or certificate number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </form>

          {showFilters && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 pt-4 border-t border-gray-200">
              <select
                value={filters.category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">All Categories</option>
                {/* Categories will be populated from Redux */}
              </select>
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="hidden">Hidden</option>
              </select>
              <select
                value={filters.stock || ''}
                onChange={(e) => handleFilterChange('stock', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">All Stock</option>
                <option value="in_stock">In Stock</option>
                <option value="low_stock">Low Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
              <select
                value={filters.featured || ''}
                onChange={(e) => handleFilterChange('featured', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">Featured</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
              <select
                value={filters.sortBy || 'createdAt'}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="createdAt">Newest</option>
                <option value="name">Name</option>
                <option value="salePrice">Price</option>
                <option value="stockQuantity">Stock</option>
              </select>
              <button
                onClick={() => dispatch(setFilters({ sortBy: 'createdAt', sortOrder: 'desc' }))}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-[#C9A227] text-white rounded-xl p-4 flex items-center justify-between">
            <span className="font-medium">{selectedProducts.length} products selected</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleBulkAction('activate')}
                className="px-3 py-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm"
              >
                Activate
              </button>
              <button
                onClick={() => handleBulkAction('deactivate')}
                className="px-3 py-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm"
              >
                Deactivate
              </button>
              <button
                onClick={() => handleBulkAction('markFeatured')}
                className="px-3 py-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm"
              >
                Mark Featured
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="px-3 py-1.5 bg-red-500 rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedProducts.length === products.length && products.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-[#C9A227] focus:ring-[#C9A227]"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product: Product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product._id)}
                        onChange={() => dispatch(toggleProductSelection(product._id))}
                        className="rounded border-gray-300 text-[#C9A227] focus:ring-[#C9A227]"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <img
                          src={product.images[0]?.url || '/placeholder.png'}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="ml-4">
                          <Link
                            to={`/admin/products/${product._id}`}
                            className="font-medium text-gray-900 hover:text-[#C9A227]"
                          >
                            {product.name}
                          </Link>
                          <p className="text-sm text-gray-500">{product.shortDescription}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{product.sku}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{product.category.name}</td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">₹{product.salePrice.toLocaleString()}</p>
                        {product.discountPercentage > 0 && (
                          <p className="text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-sm ${
                        product.stockQuantity === 0 ? 'text-red-600' :
                        product.stockQuantity <= 5 ? 'text-amber-600' :
                        'text-emerald-600'
                      }`}>
                        {product.stockQuantity}
                      </span>
                    </td>
                    <td className="px-4 py-4">{getStatusBadge(product.status)}</td>
                    <td className="px-4 py-4">
                      {product.isFeatured ? (
                        <span className="text-[#C9A227]">★</span>
                      ) : (
                        <span className="text-gray-300">★</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Link to={`/admin/products/${product._id}`}>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                            <Eye className="h-4 w-4 text-gray-600" />
                          </button>
                        </Link>
                        <Link to={`/admin/products/${product._id}/edit`}>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
                            <Edit className="h-4 w-4 text-gray-600" />
                          </button>
                        </Link>
                        <button
                          onClick={() => handleDuplicate(product._id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Duplicate"
                        >
                          <Copy className="h-4 w-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} products
            </div>
            <div className="flex items-center gap-2">
              <select
                value={pagination.limit}
                onChange={(e) => dispatch(setFilters({ ...filters, limit: parseInt(e.target.value) }))}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <button
                onClick={() => dispatch(setFilters({ ...filters, page: pagination.page - 1 }))}
                disabled={pagination.page === 1}
                className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                onClick={() => dispatch(setFilters({ ...filters, page: pagination.page + 1 }))}
                disabled={pagination.page === pagination.pages}
                className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
