import { useState } from 'react';
import { FiSearch, FiCalendar, FiClock, FiCheck, FiX, FiMail } from 'react-icons/fi';

const mockConsultations = [
  {
    id: 'CONS-001',
    customerName: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    date: '2024-01-20',
    time: '10:00 AM',
    status: 'Pending',
    type: 'Astrology',
    notes: 'Interested in ruby for career growth'
  },
  {
    id: 'CONS-002',
    customerName: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 234 567 8901',
    date: '2024-01-21',
    time: '2:00 PM',
    status: 'Approved',
    type: 'Gemstone Selection',
    notes: 'Looking for engagement ring gemstone'
  },
  {
    id: 'CONS-003',
    customerName: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1 234 567 8902',
    date: '2024-01-22',
    time: '11:30 AM',
    status: 'Rejected',
    type: 'Investment',
    notes: 'Investment consultation for emerald'
  },
];

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Approved: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Completed: 'bg-blue-100 text-blue-800',
};

export const ConsultationList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredConsultations = mockConsultations.filter(consultation => {
    const matchesSearch = consultation.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || consultation.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (id: string, newStatus: string) => {
    console.log('Update consultation status:', id, newStatus);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Consultations</h1>
        <p className="text-[#9CA3AF]">Manage consultation requests</p>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search consultations..."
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
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Consultations Table */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F3E8]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredConsultations.map((consultation) => (
                <tr key={consultation.id} className="hover:bg-[#F8F3E8] transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-[#374151]">{consultation.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-[#374151]">{consultation.customerName}</p>
                      <p className="text-xs text-[#9CA3AF]">{consultation.notes}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-[#374151]">
                        <FiMail className="h-4 w-4 text-[#9CA3AF]" />
                        {consultation.email}
                      </div>
                      <div className="text-sm text-[#9CA3AF]">{consultation.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-[#374151]">
                        <FiCalendar className="h-4 w-4 text-[#9CA3AF]" />
                        {consultation.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                        <FiClock className="h-4 w-4" />
                        {consultation.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#374151]">{consultation.type}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[consultation.status as keyof typeof statusColors]}`}>
                      {consultation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {consultation.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(consultation.id, 'Approved')}
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50 transition-colors"
                            title="Approve"
                          >
                            <FiCheck className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(consultation.id, 'Rejected')}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50 transition-colors"
                            title="Reject"
                          >
                            <FiX className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="Reschedule">
                        <FiCalendar className="h-4 w-4" />
                      </button>
                    </div>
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
