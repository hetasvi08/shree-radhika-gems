import { useState } from 'react';
import { FiSearch, FiFilter, FiEye, FiDownload, FiMoreVertical } from 'react-icons/fi';

const mockOrders = [
  {
    id: '#ORD-001',
    customer: 'John Doe',
    email: 'john@example.com',
    product: 'Burmese Ruby (3ct)',
    amount: 12500,
    status: 'Pending',
    paymentStatus: 'Paid',
    date: '2024-01-15',
    address: '123 Main St, New York, NY 10001'
  },
  {
    id: '#ORD-002',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    product: 'Blue Sapphire (5ct)',
    amount: 8900,
    status: 'Confirmed',
    paymentStatus: 'Paid',
    date: '2024-01-14',
    address: '456 Oak Ave, Los Angeles, CA 90001'
  },
  {
    id: '#ORD-003',
    customer: 'Mike Johnson',
    email: 'mike@example.com',
    product: 'Zambian Emerald (4ct)',
    amount: 15200,
    status: 'Processing',
    paymentStatus: 'Paid',
    date: '2024-01-14',
    address: '789 Pine Rd, Chicago, IL 60601'
  },
  {
    id: '#ORD-004',
    customer: 'Sarah Wilson',
    email: 'sarah@example.com',
    product: 'Diamond Ring (2ct)',
    amount: 25000,
    status: 'Shipped',
    paymentStatus: 'Paid',
    date: '2024-01-13',
    address: '321 Elm St, Houston, TX 77001'
  },
  {
    id: '#ORD-005',
    customer: 'Tom Brown',
    email: 'tom@example.com',
    product: 'Ruby Pendant',
    amount: 7800,
    status: 'Delivered',
    paymentStatus: 'Paid',
    date: '2024-01-12',
    address: '654 Maple Dr, Phoenix, AZ 85001'
  },
];

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Processing: 'bg-purple-100 text-purple-800',
  Shipped: 'bg-indigo-100 text-indigo-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

export const OrderList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    console.log('Update status:', orderId, newStatus);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Orders</h1>
        <p className="text-[#9CA3AF]">Manage customer orders</p>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search orders..."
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
            <option value="Confirmed">Confirmed</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F3E8]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Payment</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F8F3E8] transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-[#374151]">{order.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-[#374151]">{order.customer}</p>
                      <p className="text-xs text-[#9CA3AF]">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#374151]">{order.product}</td>
                  <td className="px-6 py-4 text-sm font-medium text-[#374151]">${order.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[order.status as keyof typeof statusColors]} focus:outline-none focus:ring-2 focus:ring-[#C9A227]`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#9CA3AF]">{order.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="View Details">
                        <FiEye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="Print Invoice">
                        <FiDownload className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="More">
                        <FiMoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4">
          <p className="text-sm text-[#9CA3AF]">
            Showing {filteredOrders.length} of {mockOrders.length} orders
          </p>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] hover:bg-[#F8F3E8] disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="rounded-lg bg-[#C9A227] px-3 py-2 text-sm text-white">1</button>
            <button className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] hover:bg-[#F8F3E8]">
              2
            </button>
            <button className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] hover:bg-[#F8F3E8]">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
