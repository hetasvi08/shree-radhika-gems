import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowUp,
  ArrowDown,
  Search,
  Filter
} from 'lucide-react';
import type { RootState } from '../../store';
import {
  fetchSubcategories,
  fetchCategories,
  type Subcategory
} from '../../features/admin/adminProductSlice';

export const SubcategoryManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { subcategories, categories, loading, error } = useSelector(
    (state: RootState) => state.adminProducts
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSubcategories());
  }, [dispatch]);

  const filteredSubcategories = subcategories.filter(sub => {
    const matchesSearch = sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sub.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || sub.status === statusFilter;
    const matchesCategory = !categoryFilter || sub.category._id === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this subcategory?')) {
      // Implement delete functionality
      alert('Delete functionality will be implemented with backend API');
    }
  };

  const handleReorder = async (subcategoryId: string, direction: 'up' | 'down') => {
    // Implement reorder functionality
    alert('Reorder functionality will be implemented with backend API');
  };

  const getStatusBadge = (status: string) => {
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
      }`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Subcategory Management</h1>
              <p className="mt-1 text-sm text-gray-500">Manage product subcategories</p>
            </div>
            <Link to="/admin/subcategories/new">
              <button className="inline-flex items-center px-4 py-2 bg-[#C9A227] text-white rounded-xl hover:bg-[#b89122] transition-colors">
                <Plus className="h-4 w-4 mr-2" />
                Add Subcategory
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search subcategories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent outline-none"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Subcategories Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A227]"></div>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subcategory</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Display Order</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSubcategories.map((subcategory: Subcategory) => (
                  <tr key={subcategory._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {subcategory.image && (
                          <img
                            src={subcategory.image}
                            alt={subcategory.name}
                            className="h-12 w-12 rounded-lg object-cover mr-4"
                          />
                        )}
                        <div>
                          <Link
                            to={`/admin/subcategories/${subcategory._id}`}
                            className="font-medium text-gray-900 hover:text-[#C9A227]"
                          >
                            {subcategory.name}
                          </Link>
                          {subcategory.description && (
                            <p className="text-sm text-gray-500 mt-1">{subcategory.description}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{subcategory.category.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{subcategory.slug}</td>
                    <td className="px-6 py-4">{getStatusBadge(subcategory.status)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{subcategory.displayOrder}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleReorder(subcategory._id, 'up')}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Move Up"
                        >
                          <ArrowUp className="h-4 w-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleReorder(subcategory._id, 'down')}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Move Down"
                        >
                          <ArrowDown className="h-4 w-4 text-gray-600" />
                        </button>
                        <Link to={`/admin/subcategories/${subcategory._id}`}>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                            <Eye className="h-4 w-4 text-gray-600" />
                          </button>
                        </Link>
                        <Link to={`/admin/subcategories/${subcategory._id}/edit`}>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
                            <Edit className="h-4 w-4 text-gray-600" />
                          </button>
                        </Link>
                        <button
                          onClick={() => handleDelete(subcategory._id)}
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
          )}

          {filteredSubcategories.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-gray-500">No subcategories found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
