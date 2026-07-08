import { useState } from 'react';
import { FiSearch, FiMail, FiPhone, FiCheck, FiTrash2, FiMessageSquare } from 'react-icons/fi';

const mockContacts = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    subject: 'Product Inquiry',
    message: 'I am interested in purchasing a Burmese Ruby. Can you provide more information?',
    status: 'Pending',
    date: '2024-01-15'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 234 567 8901',
    subject: 'Shipping Question',
    message: 'What are your shipping options for international orders?',
    status: 'Replied',
    date: '2024-01-14'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1 234 567 8902',
    subject: 'Certificate Verification',
    message: 'How can I verify the authenticity of the certificate?',
    status: 'Pending',
    date: '2024-01-13'
  },
];

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Replied: 'bg-green-100 text-green-800',
  Closed: 'bg-gray-100 text-gray-800',
};

export const ContactList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredContacts = mockContacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || contact.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (id: string, newStatus: string) => {
    console.log('Update contact status:', id, newStatus);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      console.log('Delete contact:', id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Contact Inquiries</h1>
        <p className="text-[#9CA3AF]">Manage customer messages</p>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search messages..."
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
            <option value="Replied">Replied</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Messages Grid */}
      <div className="grid gap-6">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-[#374151]">{contact.name}</h3>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[contact.status as keyof typeof statusColors]}`}>
                    {contact.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#374151] mb-2">{contact.subject}</p>
                <p className="text-sm text-[#374151] mb-4">{contact.message}</p>
                <div className="flex items-center gap-4 text-sm text-[#9CA3AF]">
                  <div className="flex items-center gap-2">
                    <FiMail className="h-4 w-4" />
                    {contact.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <FiPhone className="h-4 w-4" />
                    {contact.phone}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#9CA3AF]">{contact.date}</p>
              </div>
            </div>

            {contact.status === 'Pending' && (
              <div className="flex items-center gap-2 pt-4 border-t border-[#E5E7EB]">
                <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-4 py-2 text-sm font-medium text-white hover:bg-[#B89120] transition-colors">
                  <FiMessageSquare className="h-4 w-4" />
                  Reply
                </button>
                <button
                  onClick={() => handleStatusUpdate(contact.id, 'Replied')}
                  className="inline-flex items-center gap-2 rounded-[14px] border border-green-200 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 transition-colors"
                >
                  <FiCheck className="h-4 w-4" />
                  Mark as Replied
                </button>
                <button
                  onClick={() => handleDelete(contact.id)}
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
