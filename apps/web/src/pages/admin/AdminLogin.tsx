import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';
import { setCredentials } from '../../features/auth/authSlice';
import { Button } from '../../components/ui/Button';
import api from '../../services/adminApi';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', formData);
      const payload = response.data?.data;

      if (!payload?.user || payload.user.role !== 'admin') {
        setError('Access restricted to administrators only.');
        return;
      }

      dispatch(setCredentials({
        user: payload.user,
        accessToken: payload.accessToken
      }));

      const redirectTo = (location.state as { from?: string } | null)?.from ?? '/admin';
      navigate(redirectTo);
    } catch (err) {
      setError('Invalid credentials or unable to sign in.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-ivory to-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="hidden lg:block">
          <div className="space-y-6 rounded-[2rem] border border-border bg-white p-8 shadow-luxury">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
              <FiShield className="h-4 w-4" /> Admin Access
            </div>
            <h1 className="font-display text-5xl font-semibold text-ink">Luxury admin control for global gemstone commerce.</h1>
            <p className="max-w-xl text-slate-600">
              Secure access for products, orders, customers, certificates, consultations, blogs, coupons, and settings.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {['JWT auth', 'Role-based access', 'Secure redirects', 'Production-ready UI'].map((item) => (
                <div key={item} className="rounded-2xl border border-border bg-ivory p-4 text-sm font-medium text-ink">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-luxury sm:p-8">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                <FiShield className="h-8 w-8" />
              </div>
              <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Admin Sign In</h1>
              <p className="mt-3 text-slate-600">Use your administrator account to access the panel</p>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-border bg-white pl-10 pr-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                    placeholder="admin@shreeradhikagems.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-border bg-white pl-10 pr-12 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-border text-gold-500 focus:ring-gold-300"
                  />
                  <span className="text-sm text-slate-600">Remember me</span>
                </label>
                <a href="#" className="text-sm font-medium text-gold-600 hover:text-gold-700">
                  Forgot password?
                </a>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500">Protected by JWT authentication and admin role verification</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
