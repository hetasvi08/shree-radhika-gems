import { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiBell, FiSearch, FiUser } from 'react-icons/fi';
import type { RootState } from '../../store';

export const AdminLayout = ({ children }: { children?: ReactNode }) => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div>
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/90 backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              {/* Search Bar */}
              <div className="hidden md:flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-sm">
                <FiSearch className="h-4 w-4 text-[#9CA3AF]" />
                <input
                  type="text"
                  placeholder="Search products, orders, customers..."
                  className="w-64 bg-transparent text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF]"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F8F3E8] transition-colors">
                <FiBell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {/* User Menu */}
              <div className="flex items-center gap-3 rounded-full border border-[#E5E7EB] bg-white px-3 py-2 shadow-sm">
                <div className="h-8 w-8 rounded-full bg-[#C9A227] flex items-center justify-center">
                  <FiUser className="h-4 w-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-[#374151]">{user?.name || 'Admin'}</p>
                  <p className="text-xs text-[#9CA3AF]">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};
