import { useState } from 'react';
import { FiDownload, FiSearch, FiMail, FiTrash2 } from 'react-icons/fi';

const mockSubscribers = [
  {
    id: '1',
    email: 'john@example.com',
    subscribedDate: '2024-01-15',
    status: 'Active'
  },
  {
    id: '2',
    email: 'jane@example.com',
    subscribedDate: '2024-01-14',
    status: 'Active'
  },
  {
    id: '3',
    email: 'mike@example.com',
    subscribedDate: '2024-01-13',
    status: 'Unsubscribed'
  },
  {
    id: '4',
    email: 'sarah@example.com',
    subscribedDate: '2024-01-12',
    status: 'Active'
  },
];

export const NewsletterList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredSubscribers = mockSubscribers.filter(subscriber => {
    const matchesSearch = subscriber.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || subscriber.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    console.log('Export subscribers');
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this subscriber?')) {
      console.log('Delete subscriber:', id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#374151]">Newsletter</h1>
          <p className="text-[#9CA3AF]">Manage newsletter subscribers</p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#374151] shadow-sm hover:bg-[#F8F3E8] transition-colors"
        >
          <FiDownload className="h-5 w-5" />
          Export Subscribers
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-[#9CA3AF]">Total Subscribers</p>
          <p className="mt-2 text-3xl font-semibold text-[#374151]">{mockSubscribers.length}</p>
        </div>
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-[#9CA3AF]">Active Subscribers</p>
          <p className="mt-2 text-3xl font-semibold text-[#374151]">
            {mockSubscribers.filter(s => s.status === 'Active').length}
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-[#9CA3AF]">Unsubscribed</p>
          <p className="mt-2 text-3xl font-semibold text-[#374151]">
            {mockSubscribers.filter(s => s.status === 'Unsubscribed').length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search subscribers..."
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
            <option value="Unsubscribed">Unsubscribed</option>
          </select>
        </div>
      </div>

      {/* Subscribers Table */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F3E8]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Subscribed Date</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredSubscribers.map((subscriber) => (
                <tr key={subscriber.id} className="hover:bg-[#F8F3E8] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-[#F8F3E8] flex items-center justify-center">
                        <FiMail className="h-5 w-5 text-[#C9A227]" />
                      </div>
                      <span className="text-sm text-[#374151]">{subscriber.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#9CA3AF]">{subscriber.subscribedDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      subscriber.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {subscriber.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(subscriber.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
