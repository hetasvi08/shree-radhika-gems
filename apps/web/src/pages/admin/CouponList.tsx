import { useState } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiTag } from 'react-icons/fi';

const mockCoupons = [
  {
    id: '1',
    code: 'RUBY20',
    discountType: 'percentage',
    discountValue: 20,
    minPurchase: 5000,
    maxDiscount: 2000,
    expiryDate: '2024-12-31',
    usageLimit: 100,
    usedCount: 45,
    status: 'Active'
  },
  {
    id: '2',
    code: 'SAPPHIRE500',
    discountType: 'fixed',
    discountValue: 500,
    minPurchase: 10000,
    maxDiscount: 500,
    expiryDate: '2024-06-30',
    usageLimit: 50,
    usedCount: 50,
    status: 'Expired'
  },
  {
    id: '3',
    code: 'EMERALD15',
    discountType: 'percentage',
    discountValue: 15,
    minPurchase: 3000,
    maxDiscount: 1500,
    expiryDate: '2024-12-31',
    usageLimit: 200,
    usedCount: 78,
    status: 'Active'
  },
];

export const CouponList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCoupons = mockCoupons.filter(coupon => {
    const matchesSearch = coupon.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || coupon.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this coupon?')) {
      console.log('Delete coupon:', id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#374151]">Coupons</h1>
          <p className="text-[#9CA3AF]">Manage discount coupons</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors">
          <FiPlus className="h-5 w-5" />
          Create Coupon
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search coupons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCoupons.map((coupon) => (
          <div key={coupon.id} className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[#F8F3E8] flex items-center justify-center">
                  <FiTag className="h-6 w-6 text-[#C9A227]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#374151] text-lg">{coupon.code}</h3>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    coupon.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {coupon.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9CA3AF]">Discount</span>
                <span className="font-semibold text-[#374151]">
                  {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `$${coupon.discountValue}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9CA3AF]">Min Purchase</span>
                <span className="text-sm text-[#374151]">${coupon.minPurchase.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9CA3AF]">Max Discount</span>
                <span className="text-sm text-[#374151]">${coupon.maxDiscount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9CA3AF]">Expiry Date</span>
                <span className="text-sm text-[#374151]">{coupon.expiryDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9CA3AF]">Usage</span>
                <span className="text-sm text-[#374151]">{coupon.usedCount}/{coupon.usageLimit}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors">
                <FiEdit className="h-4 w-4" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(coupon.id)}
                className="rounded-[14px] border border-red-200 p-2 text-red-600 hover:bg-red-50 transition-colors"
                title="Delete"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
