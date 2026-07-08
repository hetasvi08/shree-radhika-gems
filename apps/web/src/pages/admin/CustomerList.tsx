import { useState } from 'react';
import { FiSearch, FiEye, FiMail, FiPhone, FiMapPin, FiShoppingBag } from 'react-icons/fi';

const mockCustomers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    totalOrders: 5,
    totalSpent: 45000,
    status: 'Active',
    joinedDate: '2024-01-15',
    lastOrder: '2024-01-20'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 234 567 8901',
    totalOrders: 3,
    totalSpent: 28000,
    status: 'Active',
    joinedDate: '2024-01-14',
    lastOrder: '2024-01-18'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1 234 567 8902',
    totalOrders: 8,
    totalSpent: 62000,
    status: 'Active',
    joinedDate: '2024-01-13',
    lastOrder: '2024-01-19'
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    phone: '+1 234 567 8903',
    totalOrders: 2,
    totalSpent: 15000,
    status: 'Blocked',
    joinedDate: '2024-01-12',
    lastOrder: '2024-01-10'
  },
];

export const CustomerList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleToggleBlock = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    console.log('Toggle block:', id, newStatus);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Customers</h1>
        <p className="text-[#9CA3AF]">Manage customer accounts</p>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search customers..."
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
            <option value="Blocked">Blocked</option>
          </select>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[#F8F3E8] flex items-center justify-center">
                  <span className="text-lg font-semibold text-[#C9A227]">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#374151]">{customer.name}</h3>
                  <p className="text-sm text-[#9CA3AF]">{customer.email}</p>
                </div>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                customer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {customer.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-[#374151]">
                <FiPhone className="h-4 w-4 text-[#9CA3AF]" />
                {customer.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#374151]">
                <FiShoppingBag className="h-4 w-4 text-[#9CA3AF]" />
                {customer.totalOrders} orders
              </div>
              <div className="flex items-center gap-2 text-sm text-[#374151]">
                <span className="text-[#9CA3AF]">Total spent:</span>
                <span className="font-medium">${customer.totalSpent.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#9CA3AF] mb-4">
              <span>Joined: {customer.joinedDate}</span>
              <span>Last order: {customer.lastOrder}</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors">
                <FiEye className="h-4 w-4" />
                View Details
              </button>
              <button
                onClick={() => handleToggleBlock(customer.id, customer.status)}
                className={`rounded-[14px] px-4 py-2 text-sm font-medium transition-colors ${
                  customer.status === 'Active'
                    ? 'border border-red-200 text-red-600 hover:bg-red-50'
                    : 'border border-green-200 text-green-600 hover:bg-green-50'
                }`}
              >
                {customer.status === 'Active' ? 'Block' : 'Unblock'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCustomers.length === 0 && (
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-12 text-center">
          <p className="text-[#9CA3AF]">No customers found</p>
        </div>
      )}
    </div>
  );
};
