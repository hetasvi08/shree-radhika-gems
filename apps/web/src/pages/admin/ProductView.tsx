import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiEdit, FiImage, FiLoader, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import * as adminApi from '../../services/adminApi';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const cardClass = 'rounded-[1.5rem] border border-[#E5E7EB] bg-white p-5 shadow-sm';

const Value = ({ label, value }: { label: string; value?: string | number | boolean | null }) => (
  <div>
    <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">{label}</p>
    <p className="mt-1 text-sm font-medium text-[#374151]">
      {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value || '-'}
    </p>
  </div>
);

export const ProductView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const response = await adminApi.getProductById(id);
        if (!mounted) return;
        setProduct(response?.data || response?.product || response);
      } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Failed to load product');
        navigate('/admin/products');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProduct();
    return () => {
      mounted = false;
    };
  }, [id, navigate]);

  const featuredImage = useMemo(() => {
    const images = product?.images || [];
    return images.find((image: any) => image.isFeatured) || images[0];
  }, [product]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-[18px] border border-[#E9E2C5] bg-white px-5 py-4 shadow-sm">
          <FiLoader className="h-5 w-5 animate-spin text-[#C9A227]" />
          <span className="text-sm font-medium text-[#374151]">Loading product...</span>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="space-y-6">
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
          <h1 className="text-3xl font-bold text-[#374151]">{product.title}</h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">SKU: {product.sku || '-'}</p>
        </div>
        <button
          onClick={() => navigate(`/admin/products/${product._id}/edit`)}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#C9A227] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#B89120]"
        >
          <FiEdit className="h-4 w-4" />
          Edit Product
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className={cardClass}>
          <div className="aspect-square overflow-hidden rounded-[18px] bg-[#F8F3E8]">
            {featuredImage?.url ? (
              <img src={featuredImage.url} alt={product.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-[#C9A227]">
                <FiImage className="h-12 w-12" />
              </div>
            )}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {(product.images || []).slice(0, 8).map((image: any, index: number) => (
              <div key={`${image.url}-${index}`} className="aspect-square overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
                <img src={image.url} alt={image.alt || product.title} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className={cardClass}>
            <div className="mb-4 flex items-center gap-2">
              <FiPackage className="h-5 w-5 text-[#C9A227]" />
              <h2 className="text-lg font-semibold text-[#374151]">Catalog Details</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Value label="Category" value={product.category?.name} />
              <Value label="Subcategory" value={product.subcategory?.name} />
              <Value label="Status" value={product.status} />
              <Value label="Stock" value={product.stock} />
              <Value label="Original Price" value={currency.format(Number(product.price || 0))} />
              <Value label="Sale Price" value={product.salePrice ? currency.format(Number(product.salePrice)) : '-'} />
              <Value label="Featured" value={product.isFeatured} />
              <Value label="Best Seller" value={product.isBestSeller} />
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="mb-4 text-lg font-semibold text-[#374151]">Gemstone Details</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Value label="Gem Type" value={product.gemType} />
              <Value label="Origin" value={product.origin} />
              <Value label="Carat Weight" value={product.caratWeight} />
              <Value label="Shape" value={product.shape} />
              <Value label="Color" value={product.color} />
              <Value label="Clarity" value={product.clarity} />
              <Value label="Treatment" value={product.treatment} />
              <Value label="Certificate No." value={product.certificationNumber} />
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="mb-4 text-lg font-semibold text-[#374151]">Description and SEO</h2>
            <div className="space-y-4">
              <Value label="Short Description" value={product.shortDescription} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">Full Description</p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#374151]">{product.description || '-'}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Value label="Meta Title" value={product.seoTitle} />
                <Value label="SEO URL" value={product.seoUrl || product.slug} />
                <Value label="Meta Description" value={product.seoDescription} />
                <Value label="Keywords" value={(product.seoKeywords || []).join(', ')} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
