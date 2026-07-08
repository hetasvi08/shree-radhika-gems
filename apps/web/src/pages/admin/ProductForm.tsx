import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FiArrowLeft,
  FiImage,
  FiLoader,
  FiMove,
  FiPlus,
  FiSave,
  FiStar,
  FiUpload,
  FiVideo,
  FiX
} from 'react-icons/fi';
import { AppDispatch } from '../../store';
import {
  clearSelectedProduct,
  createProductThunk,
  fetchProductById,
  updateProductThunk
} from '../../features/admin/productsSlice';
import * as adminApi from '../../services/adminApi';
import { calculateDiscount, generateSlug } from '../../utils/productUtils';

type ProductStatus = 'active' | 'draft' | 'out_of_stock' | 'hidden';

type ProductFormValues = {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  sku: string;
  brand: string;
  category: string;
  subcategory: string;
  tags: string;
  gemType: string;
  origin: string;
  caratWeight: string;
  shape: string;
  color: string;
  clarity: string;
  treatment: string;
  certificationNumber: string;
  astrologicalBenefits: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  tax: number;
  shippingCharges: number;
  stockQuantity: number;
  lowStockAlert: number;
  availability: string;
  skuManagement: string;
  youtubeUrl: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  seoUrl: string;
  featuredProduct: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  trendingProduct: boolean;
  recommendedProduct: boolean;
  status: ProductStatus;
};

type ProductFormProps = {
  isEdit?: boolean;
};

type ImageItem = {
  id: string;
  url: string;
  file?: File;
  name?: string;
  existing?: boolean;
};

const defaultValues: ProductFormValues = {
  title: '',
  slug: '',
  shortDescription: '',
  description: '',
  sku: '',
  brand: '',
  category: '',
  subcategory: '',
  tags: '',
  gemType: '',
  origin: '',
  caratWeight: '',
  shape: '',
  color: '',
  clarity: '',
  treatment: '',
  certificationNumber: '',
  astrologicalBenefits: '',
  originalPrice: 0,
  salePrice: 0,
  discountPercentage: 0,
  tax: 0,
  shippingCharges: 0,
  stockQuantity: 0,
  lowStockAlert: 5,
  availability: 'in_stock',
  skuManagement: 'manual',
  youtubeUrl: '',
  metaTitle: '',
  metaDescription: '',
  keywords: '',
  seoUrl: '',
  featuredProduct: false,
  bestSeller: false,
  newArrival: false,
  trendingProduct: false,
  recommendedProduct: false,
  status: 'draft'
};

const sectionCard = 'rounded-[1.5rem] border border-[#E9E2C5] bg-white p-5 shadow-sm';
const inputBase =
  'mt-2 w-full rounded-[14px] border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#374151] outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#C9A227]';
const labelBase = 'text-sm font-medium text-[#374151]';
const errorText = 'mt-1 text-xs font-medium text-red-600';

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className={errorText}>{message}</p> : null;

const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-5">
    <h2 className="text-lg font-semibold text-[#374151]">{title}</h2>
    <p className="mt-1 text-sm text-[#9CA3AF]">{subtitle}</p>
  </div>
);

const normalizeId = (value: any) => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value._id || value.id || '';
};

const asString = (value: any) => {
  if (value === null || value === undefined) return '';
  return String(value);
};

const parseTags = (value: any) => {
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'string') return value;
  return '';
};

const buildFileUrl = (file: File) => URL.createObjectURL(file);

export const ProductForm = ({ isEdit = false }: ProductFormProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const params = useParams();
  const productId = params.id;
  const editMode = Boolean(isEdit || productId);

  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [featuredImageId, setFeaturedImageId] = useState<string | null>(null);
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [productVideo, setProductVideo] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(editMode);
  const [loadingLookups, setLoadingLookups] = useState(true);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const slugTouched = useRef(false);
  const seoTouched = useRef(false);
  const hydratedRef = useRef(false);
  const initializedFormRef = useRef(!editMode);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<ProductFormValues>({
    defaultValues
  });

  const title = watch('title');
  const originalPrice = watch('originalPrice');
  const salePrice = watch('salePrice');
  const category = watch('category');
  const formError = (errors as any)?.root?.message as string | undefined;

  const filteredSubcategories = useMemo(() => {
    if (!category) return subcategories;
    return subcategories.filter((item) => {
      const itemCategory = normalizeId(item.category || item.categoryId || item.parentCategory);
      return !itemCategory || itemCategory === category;
    });
  }, [subcategories, category]);

  useEffect(() => {
    if (!initializedFormRef.current) return;
    const autoSlug = generateSlug(title || '');
    if (title && !slugTouched.current) {
      setValue('slug', autoSlug, { shouldValidate: true });
    }
    if (title && !seoTouched.current) {
      setValue('seoUrl', autoSlug, { shouldValidate: true });
    }
  }, [title, setValue]);

  useEffect(() => {
    const original = Number(originalPrice) || 0;
    const sale = Number(salePrice) || 0;
    const discount = calculateDiscount(original, sale > 0 ? sale : original);
    setValue('discountPercentage', discount, { shouldValidate: true });
  }, [originalPrice, salePrice, setValue]);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setLoadingLookups(true);
        const [categoriesResponse, subcategoriesResponse] = await Promise.all([
          adminApi.getCategories(),
          adminApi.getSubcategories()
        ]);

        if (!mounted) return;
        setCategories(categoriesResponse?.data || categoriesResponse?.categories || []);
        setSubcategories(subcategoriesResponse?.data || subcategoriesResponse?.subcategories || []);
      } catch (error: any) {
        if (mounted) {
          toast.error(error?.response?.data?.message || 'Failed to load product options');
        }
      } finally {
        if (mounted) setLoadingLookups(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    const loadProduct = async () => {
      if (!editMode || !productId) return;

      try {
        setLoadingProduct(true);
        const response = await dispatch(fetchProductById(productId)).unwrap();
        const product = response?.data || response?.product || response;

        if (!mounted || !product || hydratedRef.current) return;

        reset({
          ...defaultValues,
          title: asString(product.title),
          slug: asString(product.slug),
          shortDescription: asString(product.shortDescription || product.short_description),
          description: asString(product.description || ''),
          sku: asString(product.sku),
          brand: asString(product.brand),
          category: normalizeId(product.category),
          subcategory: normalizeId(product.subcategory),
          tags: parseTags(product.tags),
          gemType: asString(product.gemType || product.gem_type),
          origin: asString(product.origin),
          caratWeight: asString(product.caratWeight || product.carat_weight),
          shape: asString(product.shape),
          color: asString(product.color),
          clarity: asString(product.clarity),
          treatment: asString(product.treatment),
          certificationNumber: asString(product.certificationNumber || product.certificateNumber),
          astrologicalBenefits: asString(product.astrologicalBenefits),
          originalPrice: Number(product.price || product.originalPrice || 0),
          salePrice: Number(product.salePrice || 0),
          discountPercentage: Number(product.discountPercentage || 0),
          tax: Number(product.tax || 0),
          shippingCharges: Number(product.shippingCharges || 0),
          stockQuantity: Number(product.stock || product.stockQuantity || 0),
          lowStockAlert: Number(product.lowStockAlert || 5),
          availability: asString(product.availability || 'in_stock'),
          skuManagement: asString(product.skuManagement || 'manual'),
          youtubeUrl: asString(product.youtubeUrl || ''),
          metaTitle: asString(product.metaTitle || ''),
          metaDescription: asString(product.metaDescription || ''),
          keywords: parseTags(product.keywords),
          seoUrl: asString(product.seoUrl || product.slug),
          featuredProduct: Boolean(product.isFeatured || product.featuredProduct),
          bestSeller: Boolean(product.isBestSeller || product.bestSeller),
          newArrival: Boolean(product.isNewArrival || product.newArrival),
          trendingProduct: Boolean(product.isTrending || product.trendingProduct),
          recommendedProduct: Boolean(product.isRecommended || product.recommendedProduct),
          status: (product.status || 'draft') as ProductStatus
        });

        const existingImages = Array.isArray(product.images) ? product.images : [];
        const mappedImages = existingImages.map((image: any, index: number) => ({
          id: image._id || image.id || image.url || `existing-${index}`,
          url: image.url || image.preview || image,
          existing: true
        }));

        setImages(mappedImages);
        const featured =
          existingImages.find((image: any) => image.isFeatured) || existingImages[0];
        if (featured) {
          setFeaturedImageId(featured._id || featured.id || featured.url || mappedImages[0]?.id || null);
        }

        hydratedRef.current = true;
        initializedFormRef.current = true;
        slugTouched.current = false;
        seoTouched.current = false;
      } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Failed to load product');
        navigate('/admin/products');
      } finally {
        if (mounted) setLoadingProduct(false);
      }
    };

    loadProduct();
    return () => {
      mounted = false;
    };
  }, [dispatch, editMode, navigate, productId, reset]);

  useEffect(() => {
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!featuredImageId && images.length > 0) {
      setFeaturedImageId(images[0].id);
    }
  }, [featuredImageId, images]);

  const updateImageOrder = (from: number, to: number) => {
    if (from === to) return;
    setImages((current) => {
      const next = [...current];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const onImagesSelected = (files: FileList | null) => {
    if (!files?.length) return;
    const selected = Array.from(files).map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}`,
      url: buildFileUrl(file),
      file,
      name: file.name
    }));

    setImages((current) => [...current, ...selected]);
    setFeaturedImageId((current) => current || selected[0].id);
  };

  const removeImage = (id: string) => {
    setImages((current) => {
      const item = current.find((image) => image.id === id);
      if (item?.file) URL.revokeObjectURL(item.url);
      const next = current.filter((image) => image.id !== id);
      if (featuredImageId === id) {
        setFeaturedImageId(next[0]?.id || null);
      }
      return next;
    });
  };

  const moveImage = (from: number, direction: 'up' | 'down') => {
    const to = direction === 'up' ? from - 1 : from + 1;
    if (to < 0 || to >= images.length) return;
    updateImageOrder(from, to);
  };

  const handleImageDrop = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) return;
    updateImageOrder(dragIndex, targetIndex);
    setDragIndex(null);
  };

  const buildPayload = (values: ProductFormValues) => {
    const formData = new FormData();
    const featuredImage = images.find((item) => item.id === featuredImageId) || images[0];

    formData.append('title', values.title);
    formData.append('slug', values.slug);
    formData.append('shortDescription', values.shortDescription);
    formData.append('description', values.description);
    formData.append('sku', values.sku);
    formData.append('brand', values.brand);
    formData.append('category', values.category);
    formData.append('subcategory', values.subcategory);
    formData.append('tags', values.tags);
    formData.append('gemType', values.gemType);
    formData.append('origin', values.origin);
    formData.append('caratWeight', values.caratWeight);
    formData.append('shape', values.shape);
    formData.append('color', values.color);
    formData.append('clarity', values.clarity);
    formData.append('treatment', values.treatment);
    formData.append('certificationNumber', values.certificationNumber);
    formData.append('astrologicalBenefits', values.astrologicalBenefits);
    formData.append('price', String(values.originalPrice));
    formData.append('originalPrice', String(values.originalPrice));
    formData.append('salePrice', String(values.salePrice || 0));
    formData.append('discountPercentage', String(values.discountPercentage || 0));
    formData.append('tax', String(values.tax || 0));
    formData.append('shippingCharges', String(values.shippingCharges || 0));
    formData.append('stock', String(values.stockQuantity));
    formData.append('stockQuantity', String(values.stockQuantity));
    formData.append('lowStockAlert', String(values.lowStockAlert));
    formData.append('availability', values.availability);
    formData.append('skuManagement', values.skuManagement);
    formData.append('youtubeUrl', values.youtubeUrl);
    formData.append('metaTitle', values.metaTitle);
    formData.append('metaDescription', values.metaDescription);
    formData.append('keywords', values.keywords);
    formData.append('seoUrl', values.seoUrl);
    formData.append('isFeatured', String(values.featuredProduct));
    formData.append('isBestSeller', String(values.bestSeller));
    formData.append('isNewArrival', String(values.newArrival));
    formData.append('isTrending', String(values.trendingProduct));
    formData.append('isRecommended', String(values.recommendedProduct));
    formData.append('status', values.status);
    formData.append(
      'imagesMeta',
      JSON.stringify(
        images.map((item, index) => ({
          id: item.id,
          url: item.url,
          order: index,
          isFeatured: item.id === featuredImage?.id
        }))
      )
    );

    if (featuredImage) {
      formData.append('featuredImageId', featuredImage.id);
      formData.append('featuredImageIndex', String(images.findIndex((item) => item.id === featuredImage.id)));
    }

    images.forEach((image) => {
      if (image.file) {
        formData.append('images', image.file);
      }
    });

    if (certificateFile) {
      formData.append('certificatePdf', certificateFile);
    }

    if (productVideo) {
      formData.append('productVideo', productVideo);
    }

    return formData;
  };

  const onSubmit = async (values: ProductFormValues) => {
    if (!images.length) {
      setError('root', { type: 'manual', message: 'Add at least one product image.' });
      return;
    }

    try {
      setSubmitting(true);
      clearErrors('root');
      const formData = buildPayload(values);

      if (editMode && productId) {
        await dispatch(updateProductThunk({ id: productId, formData })).unwrap();
        toast.success('Product updated successfully');
      } else {
        await dispatch(createProductThunk(formData)).unwrap();
        toast.success('Product created successfully');
      }

      navigate('/admin/products');
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to save product');
      setError('root', { type: 'manual', message: 'Unable to save product. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingProduct && editMode) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-[18px] border border-[#E9E2C5] bg-white px-5 py-4 shadow-sm">
          <FiLoader className="h-5 w-5 animate-spin text-[#C9A227]" />
          <span className="text-sm font-medium text-[#374151]">Loading product...</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#C9A227]"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to products
          </button>
          <h1 className="text-3xl font-bold text-[#374151]">
            {editMode ? 'Edit Product' : 'Create Product'}
          </h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Manage gemstone listings, pricing, SEO, media, and publishing status.
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#B89120] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? <FiLoader className="h-4 w-4 animate-spin" /> : <FiSave className="h-4 w-4" />}
          {submitting ? 'Saving...' : editMode ? 'Update Product' : 'Create Product'}
        </button>
      </div>

      {formError && (
        <div className="rounded-[16px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div className={sectionCard}>
        <SectionTitle title="1. Basic Information" subtitle="Core product identity and storefront copy." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={labelBase}>Product Name *</label>
            <input {...register('title', { required: 'Product name is required' })} className={inputBase} placeholder="e.g. Natural Blue Sapphire Ring" />
            <FieldError message={errors.title?.message} />
          </div>
          <div>
            <label className={labelBase}>Slug *</label>
            <input
              {...register('slug', {
                required: 'Slug is required',
                onChange: () => {
                  slugTouched.current = true;
                }
              })}
              onInput={() => {
                slugTouched.current = true;
              }}
              className={inputBase}
              placeholder="natural-blue-sapphire-ring"
            />
            <FieldError message={errors.slug?.message} />
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Short Description</label>
            <textarea {...register('shortDescription')} rows={3} className={inputBase} placeholder="One-line summary shown in cards and search results" />
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Full Description</label>
            <textarea {...register('description', { required: 'Description is required' })} rows={6} className={inputBase} placeholder="Detailed product description, craftsmanship, use case, and value points" />
            <FieldError message={errors.description?.message} />
          </div>
          <div>
            <label className={labelBase}>SKU *</label>
            <input {...register('sku', { required: 'SKU is required' })} className={inputBase} placeholder="SKU-001" />
            <FieldError message={errors.sku?.message} />
          </div>
          <div>
            <label className={labelBase}>Brand</label>
            <input {...register('brand')} className={inputBase} placeholder="Brand name" />
          </div>
          <div>
            <label className={labelBase}>Category *</label>
            <select {...register('category', { required: 'Category is required' })} className={inputBase}>
              <option value="">Select category</option>
              {categories.map((item) => (
                <option key={item._id || item.id} value={item._id || item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <FieldError message={errors.category?.message} />
          </div>
          <div>
            <label className={labelBase}>Subcategory</label>
            <select {...register('subcategory')} className={inputBase}>
              <option value="">Select subcategory</option>
              {filteredSubcategories.map((item) => (
                <option key={item._id || item.id} value={item._id || item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Tags</label>
            <input {...register('tags')} className={inputBase} placeholder="ruby, gold, anniversary, astrology" />
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="2. Gemstone Details" subtitle="Stone specifications and certification data." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            ['gemType', 'Gem Type', 'e.g. Sapphire, Ruby, Emerald'],
            ['origin', 'Origin', 'e.g. Burma, Ceylon, Mozambique'],
            ['caratWeight', 'Carat Weight', 'e.g. 2.25 ct'],
            ['shape', 'Shape', 'e.g. Round, Oval, Cushion'],
            ['color', 'Color', 'e.g. Blue, Pink, Green'],
            ['clarity', 'Clarity', 'e.g. VVS, VS, SI'],
            ['treatment', 'Treatment', 'e.g. Heated, Untreated'],
            ['certificationNumber', 'Certification Number', 'Certificate reference number']
          ].map(([name, label, placeholder]) => (
            <div key={name}>
              <label className={labelBase}>{label}</label>
              <input {...register(name as keyof ProductFormValues)} className={inputBase} placeholder={placeholder} />
            </div>
          ))}
          <div>
            <label className={labelBase}>Certificate PDF Upload</label>
            <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-[14px] border border-dashed border-[#E5E7EB] px-4 py-4 text-sm text-[#6B7280] hover:border-[#C9A227] hover:bg-[#FCF7EA]">
              <FiUpload className="h-5 w-5 text-[#C9A227]" />
              <span>{certificateFile ? certificateFile.name : 'Upload certificate PDF'}</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setCertificateFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Astrological Benefits</label>
            <textarea {...register('astrologicalBenefits')} rows={4} className={inputBase} placeholder="Benefits, intent, and recommendation details for astrological shoppers" />
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="3. Pricing" subtitle="Pricing inputs and auto-calculated discount output." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div>
            <label className={labelBase}>Original Price *</label>
            <input
              type="number"
              step="0.01"
              {...register('originalPrice', {
                valueAsNumber: true,
                required: 'Original price is required',
                min: { value: 0.01, message: 'Original price must be greater than 0' }
              })}
              className={inputBase}
              placeholder="0.00"
            />
            <FieldError message={errors.originalPrice?.message} />
          </div>
          <div>
            <label className={labelBase}>Sale Price</label>
            <input
              type="number"
              step="0.01"
              {...register('salePrice', { valueAsNumber: true, min: { value: 0, message: 'Sale price cannot be negative' } })}
              className={inputBase}
              placeholder="0.00"
            />
            <FieldError message={errors.salePrice?.message} />
          </div>
          <div>
            <label className={labelBase}>Discount %</label>
            <input readOnly {...register('discountPercentage', { valueAsNumber: true })} className={`${inputBase} bg-[#FAFAFA]`} />
          </div>
          <div>
            <label className={labelBase}>Tax</label>
            <input type="number" step="0.01" {...register('tax', { valueAsNumber: true })} className={inputBase} placeholder="0.00" />
          </div>
          <div>
            <label className={labelBase}>Shipping Charges</label>
            <input type="number" step="0.01" {...register('shippingCharges', { valueAsNumber: true })} className={inputBase} placeholder="0.00" />
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="4. Inventory" subtitle="Stock thresholds and availability settings." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className={labelBase}>Stock Quantity *</label>
            <input
              type="number"
              {...register('stockQuantity', {
                valueAsNumber: true,
                required: 'Stock quantity is required',
                min: { value: 0, message: 'Stock cannot be negative' }
              })}
              className={inputBase}
              placeholder="0"
            />
            <FieldError message={errors.stockQuantity?.message} />
          </div>
          <div>
            <label className={labelBase}>Low Stock Alert</label>
            <input type="number" {...register('lowStockAlert', { valueAsNumber: true, min: 0 })} className={inputBase} placeholder="5" />
          </div>
          <div>
            <label className={labelBase}>Product Availability</label>
            <select {...register('availability')} className={inputBase}>
              <option value="in_stock">In Stock</option>
              <option value="out_of_stock">Out of Stock</option>
              <option value="preorder">Preorder</option>
            </select>
          </div>
          <div>
            <label className={labelBase}>SKU Management</label>
            <select {...register('skuManagement')} className={inputBase}>
              <option value="manual">Manual</option>
              <option value="auto">Auto-generated</option>
              <option value="warehouse">Warehouse synced</option>
            </select>
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="5. Images" subtitle="Upload, preview, reorder, and mark the featured image." />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-[14px] bg-[#FEF5E7] px-4 py-3 text-sm font-medium text-[#C9A227] transition hover:bg-[#F7E8BD]">
            <FiPlus className="h-4 w-4" />
            Add Images
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => onImagesSelected(e.target.files)} />
          </label>
          <p className="text-sm text-[#9CA3AF]">Drag and drop cards to reorder. Click star to set featured.</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={image.id}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleImageDrop(index)}
              className="group rounded-[18px] border border-[#E5E7EB] bg-[#FAFAFA] p-3"
            >
              <div className="relative aspect-square overflow-hidden rounded-[14px] bg-white">
                <img src={image.url} alt={image.name || `Product image ${index + 1}`} className="h-full w-full object-cover" />
                <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                  {index + 1}
                </div>
                {image.id === featuredImageId && (
                  <div className="absolute right-3 top-3 rounded-full bg-[#C9A227] px-2 py-1 text-xs font-semibold text-white">
                    Featured
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#374151]">{image.name || 'Existing image'}</p>
                  <p className="text-xs text-[#9CA3AF]">{image.file ? 'New upload' : 'Stored image'}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setFeaturedImageId(image.id)}
                    className={`rounded-full p-2 transition ${image.id === featuredImageId ? 'bg-[#C9A227] text-white' : 'bg-white text-[#6B7280] hover:text-[#C9A227]'}`}
                    title="Set as featured image"
                  >
                    <FiStar className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(index, 'up')}
                    className="rounded-full bg-white p-2 text-[#6B7280] transition hover:text-[#C9A227]"
                    title="Move up"
                  >
                    <FiMove className="h-4 w-4 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(index, 'down')}
                    className="rounded-full bg-white p-2 text-[#6B7280] transition hover:text-[#C9A227]"
                    title="Move down"
                  >
                    <FiMove className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImage(image.id)}
                    className="rounded-full bg-white p-2 text-[#6B7280] transition hover:text-red-600"
                    title="Remove image"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {images.length === 0 && (
            <div className="rounded-[18px] border border-dashed border-[#E5E7EB] bg-[#FAFAFA] p-8 text-center text-sm text-[#9CA3AF] sm:col-span-2 xl:col-span-3">
              <FiImage className="mx-auto mb-3 h-8 w-8 text-[#C9A227]" />
              No images added yet.
            </div>
          )}
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="6. Videos" subtitle="Add product video assets and YouTube references." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={labelBase}>Product Video Upload</label>
            <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-[14px] border border-dashed border-[#E5E7EB] px-4 py-4 text-sm text-[#6B7280] hover:border-[#C9A227] hover:bg-[#FCF7EA]">
              <FiVideo className="h-5 w-5 text-[#C9A227]" />
              <span>{productVideo ? productVideo.name : 'Upload MP4 / MOV video'}</span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => setProductVideo(e.target.files?.[0] || null)}
              />
            </label>
          </div>
          <div>
            <label className={labelBase}>YouTube URL</label>
            <input {...register('youtubeUrl')} className={inputBase} placeholder="https://youtube.com/watch?v=..." />
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="7. SEO" subtitle="Search visibility and metadata." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={labelBase}>Meta Title</label>
            <input {...register('metaTitle')} className={inputBase} placeholder="SEO title for search engines" />
          </div>
          <div>
            <label className={labelBase}>SEO URL</label>
            <input
              {...register('seoUrl', {
                onChange: () => {
                  seoTouched.current = true;
                }
              })}
              onInput={() => {
                seoTouched.current = true;
              }}
              className={inputBase}
              placeholder="product-seo-url"
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Meta Description</label>
            <textarea {...register('metaDescription')} rows={3} className={inputBase} placeholder="Concise description for search previews" />
          </div>
          <div className="md:col-span-2">
            <label className={labelBase}>Keywords</label>
            <input {...register('keywords')} className={inputBase} placeholder="gemstone, ring, certified stone, luxury jewelry" />
          </div>
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="8. Product Options" subtitle="Quick badges and merchandising flags." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            ['featuredProduct', 'Featured Product'],
            ['bestSeller', 'Best Seller'],
            ['newArrival', 'New Arrival'],
            ['trendingProduct', 'Trending Product'],
            ['recommendedProduct', 'Recommended Product']
          ].map(([key, label]) => (
            <label
              key={key}
              className="flex items-center gap-3 rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm font-medium text-[#374151]"
            >
              <input {...register(key as keyof ProductFormValues)} type="checkbox" className="h-4 w-4 accent-[#C9A227]" />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className={sectionCard}>
        <SectionTitle title="9. Product Status" subtitle="Choose how the product appears in the admin and storefront." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ['active', 'Active'],
            ['draft', 'Draft'],
            ['out_of_stock', 'Out of Stock'],
            ['hidden', 'Hidden']
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm font-medium text-[#374151]"
            >
              <input {...register('status', { required: 'Status is required' })} type="radio" value={value} className="h-4 w-4 accent-[#C9A227]" />
              {label}
            </label>
          ))}
        </div>
        <FieldError message={errors.status?.message} />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => navigate('/admin/products')}
          className="rounded-[14px] border border-[#E5E7EB] px-6 py-3 text-sm font-semibold text-[#374151] transition hover:bg-[#FAFAFA]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting || loadingLookups}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#B89120] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting || loadingLookups ? (
            <FiLoader className="h-4 w-4 animate-spin" />
          ) : (
            <FiSave className="h-4 w-4" />
          )}
          {submitting ? 'Saving...' : editMode ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
};
