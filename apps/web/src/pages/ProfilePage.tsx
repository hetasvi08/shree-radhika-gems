import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { User, Mail, Phone, MapPin, Camera, Eye, EyeOff, LogOut } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { logout } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../store';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    mobileNumber: '',
    address: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call - Replace with actual API call
    setTimeout(() => {
      setIsEditing(false);
      setIsLoading(false);
      alert('Profile updated successfully!');
    }, 1000);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { [key: string]: string } = {};
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    
    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call - Replace with actual API call
    setTimeout(() => {
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setIsLoading(false);
      alert('Password changed successfully!');
    }, 1000);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-600">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-ivory to-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] border border-border bg-white shadow-luxury">
            {/* Header */}
            <div className="border-b border-border bg-gradient-to-r from-gold-50 to-white p-8">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                    <User className="h-12 w-12" />
                  </div>
                  <button className="absolute bottom-0 right-0 rounded-full bg-gold-500 p-2 text-white hover:bg-gold-600">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-center sm:text-left">
                  <h1 className="font-display text-3xl font-semibold text-ink">{user.name}</h1>
                  <p className="text-slate-600">{user.email}</p>
                  <span className="mt-2 inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700 capitalize">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-border">
              <div className="flex gap-8 px-8">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`pb-4 text-sm font-medium transition ${
                    activeTab === 'profile'
                      ? 'border-b-2 border-gold-500 text-gold-600'
                      : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  Profile Information
                </button>
                <button
                  onClick={() => setActiveTab('password')}
                  className={`pb-4 text-sm font-medium transition ${
                    activeTab === 'password'
                      ? 'border-b-2 border-gold-500 text-gold-600'
                      : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  Change Password
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {activeTab === 'profile' ? (
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <TextField
                      label="Full Name"
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                      disabled={!isEditing}
                    />
                    <TextField
                      label="Email Address"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled
                    />
                  </div>
                  
                  <TextField
                    label="Mobile Number"
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={profileData.mobileNumber}
                    onChange={(e) => setProfileData({ ...profileData, mobileNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    disabled={!isEditing}
                  />
                  
                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Address</label>
                    <textarea
                      placeholder="Enter your address"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!isEditing}
                      rows={3}
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20 disabled:bg-slate-50 disabled:text-slate-500"
                    />
                  </div>

                  <div className="flex gap-4">
                    {isEditing ? (
                      <>
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? 'Saving...' : 'Save Changes'}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            setIsEditing(false);
                            setProfileData({
                              fullName: user?.name || '',
                              email: user?.email || '',
                              mobileNumber: '',
                              address: ''
                            });
                          }}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button type="button" onClick={() => setIsEditing(true)}>
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePasswordChange} className="max-w-md space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter current password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.currentPassword && (
                      <p className="mt-1 text-xs text-red-600">{errors.currentPassword}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder="Enter new password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.newPassword && (
                      <p className="mt-1 text-xs text-red-600">{errors.newPassword}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                    />
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Changing Password...' : 'Change Password'}
                  </Button>
                </form>
              )}
            </div>

            {/* Logout Button */}
            <div className="border-t border-border p-8">
              <Button
                variant="secondary"
                onClick={handleLogout}
                className="w-full sm:w-auto"
              >
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
