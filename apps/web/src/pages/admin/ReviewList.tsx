import { useState } from 'react';
import { FiStar, FiSearch, FiCheck, FiX, FiTrash2 } from 'react-icons/fi';

const mockReviews = [
  {
    id: '1',
    customerName: 'John Doe',
    productName: 'Burmese Ruby (3ct)',
    rating: 5,
    comment: 'Absolutely stunning ruby! The color is perfect and the certification gives me confidence.',
    status: 'Approved',
    date: '2024-01-15'
  },
  {
    id: '2',
    customerName: 'Jane Smith',
    productName: 'Blue Sapphire (5ct)',
    rating: 4,
    comment: 'Beautiful sapphire, shipping was fast. Would recommend.',
    status: 'Pending',
    date: '2024-01-14'
  },
  {
    id: '3',
    customerName: 'Mike Johnson',
    productName: 'Zambian Emerald (4ct)',
    rating: 3,
    comment: 'Good quality but expected slightly better clarity.',
    status: 'Rejected',
    date: '2024-01-13'
  },
];

export const ReviewList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredReviews = mockReviews.filter(review => {
    const matchesSearch = review.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (id: string, newStatus: string) => {
    console.log('Update review status:', id, newStatus);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this review?')) {
      console.log('Delete review:', id);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-[#C9A227] text-[#C9A227]' : 'text-[#E5E7EB]'}`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Reviews</h1>
        <p className="text-[#9CA3AF]">Manage customer reviews</p>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search reviews..."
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
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid gap-6">
        {filteredReviews.map((review) => (
          <div key={review.id} className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-[#374151]">{review.customerName}</h3>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-sm text-[#9CA3AF] mb-2">{review.productName}</p>
                <p className="text-sm text-[#374151]">{review.comment}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                  review.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  review.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {review.status}
                </span>
                <span className="text-xs text-[#9CA3AF]">{review.date}</span>
              </div>
            </div>

            {review.status === 'Pending' && (
              <div className="flex items-center gap-2 pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => handleStatusUpdate(review.id, 'Approved')}
                  className="inline-flex items-center gap-2 rounded-[14px] bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600 transition-colors"
                >
                  <FiCheck className="h-4 w-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleStatusUpdate(review.id, 'Rejected')}
                  className="inline-flex items-center gap-2 rounded-[14px] border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <FiX className="h-4 w-4" />
                  Reject
                </button>
                <button
                  onClick={() => handleDelete(review.id)}
                  className="ml-auto rounded-[14px] border border-red-200 p-2 text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
