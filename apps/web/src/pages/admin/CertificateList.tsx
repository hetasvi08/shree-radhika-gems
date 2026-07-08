import { useState } from 'react';
import { FiPlus, FiUpload, FiSearch, FiEye, FiDownload, FiShield } from 'react-icons/fi';

const mockCertificates = [
  {
    id: 'CERT-001',
    productId: 'PRD-001',
    productName: 'Burmese Ruby (3ct)',
    certificateNumber: 'GIA-123456',
    issueDate: '2024-01-15',
    expiryDate: '2025-01-15',
    status: 'Active',
    pdfUrl: '#'
  },
  {
    id: 'CERT-002',
    productId: 'PRD-002',
    productName: 'Blue Sapphire (5ct)',
    certificateNumber: 'GIA-789012',
    issueDate: '2024-01-14',
    expiryDate: '2025-01-14',
    status: 'Active',
    pdfUrl: '#'
  },
  {
    id: 'CERT-003',
    productId: 'PRD-003',
    productName: 'Zambian Emerald (4ct)',
    certificateNumber: 'GIA-345678',
    issueDate: '2024-01-13',
    expiryDate: '2025-01-13',
    status: 'Expired',
    pdfUrl: '#'
  },
];

export const CertificateList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCertificates = mockCertificates.filter(cert => {
    const matchesSearch = cert.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || cert.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#374151]">Certificates</h1>
          <p className="text-[#9CA3AF]">Manage product certificates</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors">
          <FiPlus className="h-5 w-5" />
          Add Certificate
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search certificates..."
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

      {/* Certificates Table */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F3E8]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Certificate ID</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Certificate Number</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Issue Date</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Expiry Date</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredCertificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-[#F8F3E8] transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-[#374151]">{cert.id}</td>
                  <td className="px-6 py-4 text-sm text-[#374151]">{cert.certificateNumber}</td>
                  <td className="px-6 py-4 text-sm text-[#374151]">{cert.productName}</td>
                  <td className="px-6 py-4 text-sm text-[#9CA3AF]">{cert.issueDate}</td>
                  <td className="px-6 py-4 text-sm text-[#9CA3AF]">{cert.expiryDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      cert.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {cert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="View">
                        <FiEye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="Download PDF">
                        <FiDownload className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors" title="Verify">
                        <FiShield className="h-4 w-4" />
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
