import { useState } from 'react';
import { FiSave, FiUpload, FiGlobe, FiDollarSign, FiTruck, FiShield } from 'react-icons/fi';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    // General
    companyName: 'Shree Radhika Gems',
    companyEmail: 'info@shreeradhikagems.com',
    companyPhone: '+91 98765 43210',
    companyAddress: '123 Gem Street, Jaipur, Rajasthan, India',
    
    // Social Media
    facebook: 'https://facebook.com/shreeradhikagems',
    instagram: 'https://instagram.com/shreeradhikagems',
    twitter: 'https://twitter.com/shreeradhikagems',
    youtube: 'https://youtube.com/shreeradhikagems',
    
    // Shipping
    domesticShipping: 500,
    internationalShipping: 2000,
    freeShippingThreshold: 10000,
    
    // Tax
    taxRate: 18,
    taxIncluded: true,
    
    // Payment
    stripePublicKey: '',
    paypalClientId: '',
    razorpayKeyId: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Settings saved:', formData);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: FiGlobe },
    { id: 'shipping', label: 'Shipping', icon: FiTruck },
    { id: 'tax', label: 'Tax', icon: FiDollarSign },
    { id: 'payment', label: 'Payment', icon: FiShield },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Settings</h1>
        <p className="text-[#9CA3AF]">Manage your store settings</p>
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

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {activeTab === 'general' && (
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">General Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Company Email</label>
                  <input
                    type="email"
                    name="companyEmail"
                    value={formData.companyEmail}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Company Phone</label>
                  <input
                    type="text"
                    name="companyPhone"
                    value={formData.companyPhone}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Company Address</label>
                <textarea
                  name="companyAddress"
                  value={formData.companyAddress}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent resize-none"
                />
              </div>

              <div>
                <h4 className="text-md font-semibold text-[#374151] mb-4">Social Media Links</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-2">Facebook</label>
                    <input
                      type="url"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleChange}
                      className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-2">Instagram</label>
                    <input
                      type="url"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-2">Twitter</label>
                    <input
                      type="url"
                      name="twitter"
                      value={formData.twitter}
                      onChange={handleChange}
                      className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-2">YouTube</label>
                    <input
                      type="url"
                      name="youtube"
                      value={formData.youtube}
                      onChange={handleChange}
                      className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Shipping Settings</h3>
            
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Domestic Shipping Charge ($)</label>
                  <input
                    type="number"
                    name="domesticShipping"
                    value={formData.domesticShipping}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">International Shipping Charge ($)</label>
                  <input
                    type="number"
                    name="internationalShipping"
                    value={formData.internationalShipping}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Free Shipping Threshold ($)</label>
                <input
                  type="number"
                  name="freeShippingThreshold"
                  value={formData.freeShippingThreshold}
                  onChange={handleChange}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                />
                <p className="mt-2 text-xs text-[#9CA3AF]">Orders above this amount get free shipping</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tax' && (
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Tax Settings</h3>
            
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Tax Rate (%)</label>
                  <input
                    type="number"
                    name="taxRate"
                    value={formData.taxRate}
                    onChange={handleChange}
                    className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="taxIncluded"
                    checked={formData.taxIncluded}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-[#E5E7EB] text-[#C9A227] focus:ring-[#C9A227]"
                  />
                  <span className="text-sm font-medium text-[#374151]">Include tax in product prices</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#374151] mb-6">Payment Gateway Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Stripe Public Key</label>
                <input
                  type="text"
                  name="stripePublicKey"
                  value={formData.stripePublicKey}
                  onChange={handleChange}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  placeholder="pk_live_..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">PayPal Client ID</label>
                <input
                  type="text"
                  name="paypalClientId"
                  value={formData.paypalClientId}
                  onChange={handleChange}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  placeholder="Your PayPal client ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Razorpay Key ID</label>
                <input
                  type="text"
                  name="razorpayKeyId"
                  value={formData.razorpayKeyId}
                  onChange={handleChange}
                  className="w-full rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  placeholder="rzp_live_..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors"
          >
            <FiSave className="h-4 w-4" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
