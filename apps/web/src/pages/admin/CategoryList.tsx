import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit,
  FiEye,
  FiFilter,
  FiImage,
  FiLayers,
  FiLoader,
  FiPackage,
  FiPlus,
  FiSearch,
  FiTrash2,
  FiUpload,
  FiX
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import * as adminApi from '../../services/adminApi';
import {
  deselectAllCategories,
  fetchCategories,
  selectAllCategories,
  setFilters,
  setLimit,
  setPage,
  toggleCategorySelection
} from '../../features/admin/categoriesSlice';
import { AppDispatch, RootState } from '../../store';

type CategoryMode = 'create' | 'edit' | 'view';

type CategoryRecord = {
  _id: string;
  name: string;
  slug: string;
  image?: string | { url?: string };
  icon?: string | { url?: string };
  description?: string;
  isActive?: boolean;
  sortOrder?: number;
  createdAt?: string;
  productCount?: number;
  productsCount?: number;
  displayOrder?: number;
  status?: string;
};

type CategoryFormState = {
  name: string;
  slug: string;
  description: string;
  icon: string;
  status: 'active' | 'inactive';
  displayOrder: string;
};

type ProductRecord = {
  _id: string;
  title?: string;
  name?: string;
  sku?: string;
  status?: string;
  images?: Array<{ url?: string }>;
};

const initialFormState: CategoryFormState = {
  name: '',
  slug: '',
  description: '',
  icon: '',
  status: 'active',
  displayOrder: '0',
};

const pageSizeOptions = [10, 25, 50, 100];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const truncate = (value?: string, length = 80) => {
  if (!value) return '-';
  return value.length > length ? `${value.slice(0, length)}…` : value;
};

const getImageUrl = (value?: string | { url?: string }) => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value.url || '';
};

const getPreviewUrl = (value?: string | { url?: string }) => {
  const url = getImageUrl(value);
  return url && (url.startsWith('http') || url.startsWith('data:') || url.startsWith('/')) ? url : '';
};

const getStatusMeta = (category: CategoryRecord) => {
  const active = category.status ? category.status === 'active' || category.status === 'Active' : Boolean(category.isActive);
  return active
    ? { label: 'Active', className: 'bg-green-100 text-green-700 border-green-200' }
    : { label: 'Inactive', className: 'bg-gray-100 text-gray-700 border-gray-200' };
};

const getCategoryProductCount = (category: CategoryRecord) =>
  category.productCount ?? category.productsCount ?? 0;

const getCategoryDisplayOrder = (category: CategoryRecord) =>
  category.displayOrder ?? category.sortOrder ?? 0;

const emptyCategoryRecord = (): CategoryRecord => ({
  _id: '',
  name: '',
  slug: '',
  description: '',
  image: '',
  icon: '',
  isActive: true,
  sortOrder: 0,
  createdAt: new Date().toISOString(),
});

export const CategoryList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, filters, pagination, loading, selectedCategories } = useSelector(
    (state: RootState) => state.adminCategories
  );

  const [showFilters, setShowFilters] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState<CategoryMode>('create');
  const [form, setForm] = useState<CategoryFormState>(initialFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [currentCategory, setCurrentCategory] = useState<CategoryRecord | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string>('');
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'single' | 'bulk'; id?: string } | null>(null);
  const [showProductsModal, setShowProductsModal] = useState(false);
  const [categoryProducts, setCategoryProducts] = useState<ProductRecord[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsCategoryName, setProductsCategoryName] = useState('');

  useEffect(() => {
    dispatch(fetchCategories(filters));
  }, [dispatch, filters]);

  const refreshCategories = () => {
    dispatch(fetchCategories(filters));
  };

  const resetForm = (category?: CategoryRecord | null) => {
    if (imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview);
    if (iconPreview.startsWith('blob:')) URL.revokeObjectURL(iconPreview);
    setForm({
      name: category?.name || '',
      slug: category?.slug || '',
      description: category?.description || '',
      icon: typeof category?.icon === 'string' ? category.icon : '',
      status: category?.status === 'inactive' || category?.isActive === false ? 'inactive' : 'active',
      displayOrder: String(getCategoryDisplayOrder(category || emptyCategoryRecord())),
    });
    setFormErrors({});
    setImageFile(null);
    setIconFile(null);
    setImagePreview(getPreviewUrl(category?.image));
    setIconPreview(getPreviewUrl(category?.icon));
  };

  const openCreateModal = () => {
    setCurrentCategory(null);
    setMode('create');
    resetForm(null);
    setModalOpen(true);
  };

  const openCategoryModal = async (categoryId: string, nextMode: CategoryMode) => {
    setModalOpen(true);
    setMode(nextMode);
    setFormLoading(true);
    setCurrentCategory(null);
    try {
      const response = await adminApi.getCategoryById(categoryId);
      const payload = response?.data || response?.category || response;
      const category: CategoryRecord = payload?.category || payload || emptyCategoryRecord();
      setCurrentCategory(category);
      resetForm(category);
    } catch (error) {
      toast.error('Failed to load category details');
      setModalOpen(false);
    } finally {
      setFormLoading(false);
    }
  };

  const openProductsModal = async (category: CategoryRecord) => {
    setShowProductsModal(true);
    setProductsLoading(true);
    setProductsCategoryName(category.name);
    try {
      const response = await adminApi.getCategoryProducts(category._id, { limit: 20 });
      const payload = response?.data || response?.products || response;
      setCategoryProducts(payload?.products || payload?.data || payload || []);
    } catch (error) {
      toast.error('Failed to load category products');
      setCategoryProducts([]);
    } finally {
      setProductsLoading(false);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!form.name.trim()) errors.name = 'Category name is required';
    if (!form.slug.trim()) errors.slug = 'Slug is required';
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      errors.slug = 'Use lowercase letters, numbers, and hyphens only';
    }

    if (form.displayOrder.trim() && Number.isNaN(Number(form.displayOrder))) {
      errors.displayOrder = 'Display order must be a number';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildPayload = () => {
    const resolvedIcon = form.icon.trim() || getPreviewUrl(currentCategory?.icon);
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim(),
      icon: resolvedIcon,
      isActive: form.status === 'active',
      sortOrder: Number(form.displayOrder || 0),
    };

    const formData = new FormData();
    formData.append('name', payload.name);
    formData.append('slug', payload.slug);
    formData.append('description', payload.description);
    formData.append('icon', payload.icon);
    formData.append('isActive', String(payload.isActive));
    formData.append('sortOrder', String(payload.sortOrder));
    if (imageFile) formData.append('image', imageFile);
    if (iconFile) formData.append('iconFile', iconFile);

    return { payload, formData };
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const { payload, formData } = buildPayload();
    setSaving(true);

    try {
      if (mode === 'create') {
        await adminApi.createCategory(formData);
        toast.success('Category created successfully');
      } else if (currentCategory?._id) {
        const shouldUseFormData = Boolean(imageFile || iconFile);
        if (shouldUseFormData) {
          await adminApi.updateCategoryWithImage(currentCategory._id, formData);
        } else {
          await adminApi.updateCategory(currentCategory._id, payload);
        }
        toast.success('Category updated successfully');
      }

      setModalOpen(false);
      setCurrentCategory(null);
      dispatch(deselectAllCategories());
      refreshCategories();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.type === 'bulk') {
        await Promise.all(selectedCategories.map((id) => adminApi.deleteCategory(id)));
        toast.success(`${selectedCategories.length} categories deleted`);
        dispatch(deselectAllCategories());
      } else if (deleteTarget.id) {
        await adminApi.deleteCategory(deleteTarget.id);
        toast.success('Category deleted successfully');
        dispatch(deselectAllCategories());
      }
      refreshCategories();
    } catch (error) {
      toast.error('Failed to delete category');
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleSearch = (value: string) => {
    dispatch(setFilters({ search: value }));
  };

  const visibleCategories = useMemo(() => categories || [], [categories]);
  const pages = pagination.pages || 1;
  const visiblePageButtons = useMemo(() => {
    if (pages <= 7) return Array.from({ length: pages }, (_, index) => index + 1);
    const current = filters.page;
    const buttons = new Set<number>([1, pages, current, current - 1, current + 1, current - 2, current + 2]);
    return Array.from(buttons).filter((page) => page >= 1 && page <= pages).sort((a, b) => a - b);
  }, [filters.page, pages]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#374151]">Categories</h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Manage gemstone categories, product mapping, and storefront ordering
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#B89120]"
        >
          <FiPlus className="h-5 w-5" />
          Add New Category
        </button>
      </div>

      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                placeholder="Search category name..."
                value={filters.search || ''}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full rounded-[14px] border border-[#E5E7EB] py-3 pl-12 pr-4 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:border-transparent focus:ring-2 focus:ring-[#C9A227]"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F8F3E8]"
            >
              <FiFilter className="h-4 w-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#374151]">Status</label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => dispatch(setFilters({ status: e.target.value || undefined }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#374151]">Sort By</label>
                <select
                  value={filters.sort || 'createdAt'}
                  onChange={(e) => dispatch(setFilters({ sort: e.target.value }))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option value="name">Name A-Z</option>
                  <option value="-name">Name Z-A</option>
                  <option value="sortOrder">Display Order Low-High</option>
                  <option value="-sortOrder">Display Order High-Low</option>
                  <option value="createdAt">Created Date Oldest</option>
                  <option value="-createdAt">Created Date Newest</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#374151]">Items Per Page</label>
                <select
                  value={filters.limit}
                  onChange={(e) => dispatch(setLimit(Number(e.target.value)))}
                  className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  {pageSizeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                {selectedCategories.length > 0 && (
                  <button
                    onClick={() => setDeleteTarget({ type: 'bulk' })}
                    className="w-full rounded-[12px] bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
                  >
                    Delete Selected ({selectedCategories.length})
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm">
        {loading && visibleCategories.length === 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#FEF5E7] to-[#F8F3E8]">
                <tr>
                  {['', 'Category', 'Slug', 'Description', 'Icon', 'Status', 'Products', 'Order', 'Created', 'Actions'].map((label, index) => (
                    <th
                      key={`${label}-${index}`}
                      className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {Array.from({ length: filters.limit }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-6 py-4">
                      <div className="h-4 w-4 rounded bg-[#F0EAE0]" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-[#F0EAE0]" />
                        <div className="space-y-2">
                          <div className="h-4 w-32 rounded bg-[#F0EAE0]" />
                          <div className="h-3 w-16 rounded bg-[#F0EAE0]" />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><div className="h-4 w-28 rounded bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-full rounded bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-8 w-16 rounded-full bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-8 w-20 rounded-full bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-16 rounded bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-12 rounded bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-24 rounded bg-[#F0EAE0]" /></td>
                    <td className="px-6 py-4"><div className="h-8 w-28 rounded bg-[#F0EAE0]" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="flex min-h-[22rem] items-center justify-center px-6 py-16 text-center">
            <div>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF5E7] text-[#C9A227]">
                <FiLayers className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-[#374151]">No categories found</h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">Try changing your filters or create a new category.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px]">
              <thead className="bg-gradient-to-r from-[#FEF5E7] to-[#F8F3E8]">
                <tr>
                  <th className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedCategories.length === visibleCategories.length && visibleCategories.length > 0}
                      onChange={() =>
                        selectedCategories.length === visibleCategories.length
                          ? dispatch(deselectAllCategories())
                          : dispatch(selectAllCategories())
                      }
                      className="h-4 w-4 rounded border-[#E5E7EB] text-[#C9A227] focus:ring-[#C9A227]"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Category Image</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Category Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Slug</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Description</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Icon</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Product Count</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Display Order</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Created Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#374151]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {visibleCategories.map((category) => {
                  const statusMeta = getStatusMeta(category);
                  const imageUrl = getImageUrl(category.image);
                  const iconUrl = getImageUrl(category.icon);
                  const displayCount = getCategoryProductCount(category);

                  return (
                    <tr key={category._id} className="transition-colors hover:bg-[#F8F3E8]">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category._id)}
                          onChange={() => dispatch(toggleCategorySelection(category._id))}
                          className="h-4 w-4 rounded border-[#E5E7EB] text-[#C9A227] focus:ring-[#C9A227]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={category.name}
                              className="h-12 w-12 rounded-xl border border-[#E5E7EB] object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] text-[#9CA3AF]">
                              <FiImage className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#374151]">{category.name}</p>
                            <p className="text-xs text-[#9CA3AF]">{category._id.slice(0, 8)}…</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-[#374151]">{category.name}</td>
                      <td className="px-6 py-4 text-sm text-[#374151]">{category.slug}</td>
                      <td className="px-6 py-4 text-sm text-[#9CA3AF]">{truncate(category.description, 72)}</td>
                      <td className="px-6 py-4">
                        {iconUrl ? (
                          <div className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-xs font-semibold text-[#374151]">
                            {iconUrl.startsWith('http') ? (
                              <img src={iconUrl} alt={`${category.name} icon`} className="h-5 w-5 object-contain" />
                            ) : (
                              <span className="truncate">{category.icon as string}</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[#9CA3AF]">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusMeta.className}`}>
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-[#374151]">{displayCount}</td>
                      <td className="px-6 py-4 text-sm text-[#374151]">{getCategoryDisplayOrder(category)}</td>
                      <td className="px-6 py-4 text-sm text-[#9CA3AF]">
                        {category.createdAt
                          ? new Date(category.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            onClick={() => openCategoryModal(category._id, 'view')}
                            className="rounded-lg p-2 text-[#374151] transition-colors hover:bg-[#F0EAE0]"
                            title="View"
                          >
                            <FiEye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openCategoryModal(category._id, 'edit')}
                            className="rounded-lg p-2 text-[#374151] transition-colors hover:bg-[#F0EAE0]"
                            title="Edit"
                          >
                            <FiEdit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openProductsModal(category)}
                            className="rounded-lg p-2 text-[#374151] transition-colors hover:bg-[#F0EAE0]"
                            title="View Products"
                          >
                            <FiPackage className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget({ type: 'single', id: category._id })}
                            className="rounded-lg p-2 text-red-600 transition-colors hover:bg-red-50"
                            title="Delete"
                          >
                            <FiTrash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {pagination.total > 0 && (
          <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F8F3E8] px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-[#9CA3AF]">
              Showing {((filters.page - 1) * filters.limit) + 1} to {Math.min(filters.page * filters.limit, pagination.total)} of {pagination.total} categories
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => dispatch(setPage(Math.max(1, filters.page - 1)))}
                disabled={filters.page === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiChevronLeft className="h-4 w-4" />
                Prev
              </button>
              {visiblePageButtons.map((page) => (
                <button
                  key={page}
                  onClick={() => dispatch(setPage(page))}
                  className={`min-w-10 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    filters.page === page
                      ? 'bg-[#C9A227] text-white'
                      : 'border border-[#E5E7EB] text-[#374151] hover:bg-white'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => dispatch(setPage(Math.min(pages, filters.page + 1)))}
                disabled={filters.page === pages}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-[24px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-[#374151]">
                  {mode === 'create' ? 'Add Category' : mode === 'edit' ? 'Edit Category' : 'Category Details'}
                </h2>
                <p className="text-sm text-[#9CA3AF]">
                  {mode === 'view' ? 'Review category information' : 'Manage category content and storefront display'}
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 text-[#9CA3AF] transition-colors hover:bg-[#F8F3E8] hover:text-[#374151]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[calc(92vh-76px)] overflow-y-auto p-6">
              {formLoading ? (
                <div className="flex min-h-[340px] items-center justify-center">
                  <div className="text-center">
                    <FiLoader className="mx-auto mb-4 h-8 w-8 animate-spin text-[#C9A227]" />
                    <p className="text-sm text-[#9CA3AF]">Loading category details...</p>
                  </div>
                </div>
              ) : (
                <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (mode !== 'view') handleSave();
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#374151]">Category Name *</label>
                      <input
                        value={form.name}
                        onChange={(e) => {
                          const value = e.target.value;
                          setForm((prev) => ({
                            ...prev,
                            name: value,
                            slug: prev.slug && prev.slug !== slugify(prev.name) ? prev.slug : slugify(value),
                          }));
                        }}
                        disabled={mode === 'view'}
                        className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                        placeholder="Enter category name"
                      />
                      {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#374151]">Slug *</label>
                      <input
                        value={form.slug}
                        onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value.trim().toLowerCase() }))}
                        disabled={mode === 'view'}
                        className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                        placeholder="auto-generated-slug"
                      />
                      <p className="mt-1 text-xs text-[#9CA3AF]">Lowercase letters, numbers, and hyphens only</p>
                      {formErrors.slug && <p className="mt-1 text-xs text-red-600">{formErrors.slug}</p>}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#374151]">Category Image</label>
                        <label className="flex cursor-pointer items-center justify-between rounded-[14px] border border-dashed border-[#D8C27A] bg-[#FFFDF7] px-4 py-3 text-sm text-[#374151] transition-colors hover:bg-[#FEF5E7]">
                          <span className="flex items-center gap-2">
                            <FiUpload className="h-4 w-4 text-[#C9A227]" />
                            {imageFile ? imageFile.name : 'Upload image'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={mode === 'view'}
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null;
                              setImageFile(file);
                              if (imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview);
                              setImagePreview(file ? URL.createObjectURL(file) : getPreviewUrl(currentCategory?.image));
                            }}
                          />
                        </label>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#374151]">Icon Selection / Upload</label>
                        <input
                          value={form.icon}
                          onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
                          disabled={mode === 'view'}
                          className="mb-2 w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                          placeholder="Icon name, URL, or class token"
                        />
                        <label className="flex cursor-pointer items-center justify-between rounded-[14px] border border-dashed border-[#D8C27A] bg-[#FFFDF7] px-4 py-3 text-sm text-[#374151] transition-colors hover:bg-[#FEF5E7]">
                          <span className="flex items-center gap-2">
                            <FiUpload className="h-4 w-4 text-[#C9A227]" />
                            {iconFile ? iconFile.name : 'Upload icon image'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={mode === 'view'}
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null;
                              setIconFile(file);
                              if (iconPreview.startsWith('blob:')) URL.revokeObjectURL(iconPreview);
                              setIconPreview(file ? URL.createObjectURL(file) : getPreviewUrl(currentCategory?.icon));
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#374151]">Description</label>
                      <textarea
                        rows={4}
                        value={form.description}
                        onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                        disabled={mode === 'view'}
                        className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                        placeholder="Add a short description for category listings"
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#374151]">Status</label>
                        <select
                          value={form.status}
                          onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as 'active' | 'inactive' }))}
                          disabled={mode === 'view'}
                          className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#374151]">Display Order</label>
                        <input
                          type="number"
                          min="0"
                          value={form.displayOrder}
                          onChange={(e) => setForm((prev) => ({ ...prev, displayOrder: e.target.value }))}
                          disabled={mode === 'view'}
                          className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] outline-none transition-all placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#C9A227] disabled:bg-[#FAFAFA]"
                          placeholder="0"
                        />
                        {formErrors.displayOrder && <p className="mt-1 text-xs text-red-600">{formErrors.displayOrder}</p>}
                      </div>
                    </div>

                    {mode !== 'view' && (
                      <div className="flex gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setModalOpen(false)}
                          className="rounded-[12px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F8F3E8]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="inline-flex items-center gap-2 rounded-[12px] bg-[#C9A227] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B89120] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {saving && <FiLoader className="h-4 w-4 animate-spin" />}
                          {mode === 'create' ? 'Create Category' : 'Save Changes'}
                        </button>
                      </div>
                    )}
                  </form>

                  <div className="space-y-4 rounded-[20px] border border-[#E5E7EB] bg-[#FAFAFA] p-5">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-[#374151]">Preview</h3>
                    <div className="overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white shadow-sm">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Category preview" className="h-56 w-full object-cover" />
                      ) : (
                        <div className="flex h-56 items-center justify-center bg-[#F8F3E8] text-[#9CA3AF]">
                          <FiImage className="h-10 w-10" />
                        </div>
                      )}
                      <div className="space-y-3 p-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-lg font-semibold text-[#374151]">{form.name || 'Category name'}</h4>
                            <span
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                                form.status === 'active'
                                  ? 'border-green-200 bg-green-100 text-green-700'
                                  : 'border-gray-200 bg-gray-100 text-gray-700'
                              }`}
                            >
                              {form.status === 'active' ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <p className="text-sm text-[#9CA3AF]">{form.slug || 'generated-slug'}</p>
                        </div>
                        <p className="text-sm leading-6 text-[#6B7280]">{form.description || 'Category description preview will appear here.'}</p>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="rounded-[14px] bg-[#F8F3E8] p-3">
                            <p className="text-xs text-[#9CA3AF]">Display Order</p>
                            <p className="font-semibold text-[#374151]">{form.displayOrder || '0'}</p>
                          </div>
                          <div className="rounded-[14px] bg-[#F8F3E8] p-3">
                            <p className="text-xs text-[#9CA3AF]">Products</p>
                            <p className="font-semibold text-[#374151]">{currentCategory ? getCategoryProductCount(currentCategory) : '—'}</p>
                          </div>
                        </div>
                        <div className="rounded-[14px] border border-dashed border-[#E5E7EB] p-3 text-xs text-[#9CA3AF]">
                          {form.icon || iconFile ? 'Icon ready' : 'Add an icon name or upload an icon image'}
                        </div>
                        {iconPreview && (
                          <div className="flex items-center gap-3 rounded-[14px] bg-[#F8F3E8] p-3">
                            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                              <img src={iconPreview} alt="Icon preview" className="h-full w-full object-cover" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">Icon Preview</p>
                              <p className="text-sm text-[#374151]">{form.icon || 'Uploaded icon image'}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showProductsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[24px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-[#374151]">Products in {productsCategoryName}</h2>
                <p className="text-sm text-[#9CA3AF]">Quick view of products assigned to this category</p>
              </div>
              <button
                onClick={() => setShowProductsModal(false)}
                className="rounded-full p-2 text-[#9CA3AF] transition-colors hover:bg-[#F8F3E8] hover:text-[#374151]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[calc(90vh-76px)] overflow-y-auto p-6">
              {productsLoading ? (
                <div className="flex min-h-[250px] items-center justify-center">
                  <FiLoader className="h-8 w-8 animate-spin text-[#C9A227]" />
                </div>
              ) : categoryProducts.length === 0 ? (
                <div className="py-16 text-center">
                  <FiPackage className="mx-auto mb-3 h-10 w-10 text-[#C9A227]" />
                  <p className="font-medium text-[#374151]">No products found in this category</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {categoryProducts.map((product) => (
                    <div
                      key={product._id}
                      className="flex items-center gap-4 rounded-[16px] border border-[#E5E7EB] bg-white p-4 shadow-sm"
                    >
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-[#F8F3E8]">
                        {product.images?.[0]?.url ? (
                          <img src={product.images[0].url} alt={product.title || product.name || 'Product'} className="h-full w-full object-cover" />
                        ) : (
                          <FiPackage className="h-6 w-6 text-[#C9A227]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-[#374151]">{product.title || product.name || 'Untitled product'}</p>
                        <p className="text-sm text-[#9CA3AF]">SKU: {product.sku || '-'}</p>
                      </div>
                      <span className="rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold text-[#C9A227]">
                        {product.status || 'N/A'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#374151]">Delete category?</h3>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              {deleteTarget.type === 'bulk'
                ? `This will permanently delete ${selectedCategories.length} selected categories.`
                : 'This will permanently delete the selected category.'}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-[12px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F8F3E8]"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-[12px] bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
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
