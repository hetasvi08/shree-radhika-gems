import { useState } from 'react';
import { useSelector } from 'react-redux';
import { FiUser, FiMail, FiPhone, FiLock, FiCamera, FiSave } from 'react-icons/fi';
import type { RootState } from '../../store';

export const AdminProfile = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    fullName: user?.name || 'Admin',
    email: user?.email || 'admin@shreeradhikagems.com',
    phone: '+91 98765 43210',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile updated:', formData);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    console.log('Password updated');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiLock },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Profile</h1>
        <p className="text-[#9CA3AF]">Manage your account settings</p>
      </div>

      {/* Tabs */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-2 shadow-sm">
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-[14px] px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#C9A227] text-white'
                    : 'text-[#374151] hover:bg-[#F8F3E8]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSubmit} className="space-y-6">
          {/* Profile Picture */}
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Profile Picture</h3>
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-full bg-[#F8F3E8] flex items-center justify-center">
                <FiUser className="h-12 w-12 text-[#C9A227]" />
              </div>
              <div>
                <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-4 py-2 text-sm font-medium text-white hover:bg-[#B89120] transition-colors">
                  <FiCamera className="h-4 w-4" />
                  Upload New Picture
                </button>
                <p className="mt-2 text-xs text-[#9CA3AF]">JPG, PNG or GIF. Max size 2MB.</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Personal Information</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Phone Number</label>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors"
            >
              <FiSave className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <form onSubmit={handlePasswordSubmit} className="space-y-6">
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Change Password</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Current Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    placeholder="Enter current password"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">New Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    placeholder="Enter new password"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Confirm New Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    placeholder="Confirm new password"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors"
            >
              <FiSave className="h-4 w-4" />
              Update Password
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
