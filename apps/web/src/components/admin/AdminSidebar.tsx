import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiLayout, 
  FiBox, 
  FiFolder, 
  FiShoppingCart, 
  FiUsers, 
  FiShield, 
  FiCalendar, 
  FiFileText, 
  FiStar, 
  FiTag, 
  FiMessageSquare, 
  FiMail, 
  FiSettings, 
  FiUser, 
  FiLogOut,
  FiBarChart2,
  FiX,
  FiChevronRight,
  FiChevronLeft
} from 'react-icons/fi';

const navigation = [
  { label: 'Dashboard', to: '/admin', icon: FiLayout },
  { label: 'Products', to: '/admin/products', icon: FiBox },
  { label: 'Categories', to: '/admin/categories', icon: FiFolder },
  { label: 'Analytics', to: '/admin/analytics', icon: FiBarChart2 },
  { label: 'Orders', to: '/admin/orders', icon: FiShoppingCart },
  { label: 'Customers', to: '/admin/customers', icon: FiUsers },
  { label: 'Certificate Management', to: '/admin/certificates', icon: FiShield },
  { label: 'Astrology Consultations', to: '/admin/consultations', icon: FiCalendar },
  { label: 'Blog Management', to: '/admin/blog', icon: FiFileText },
  { label: 'Reviews', to: '/admin/reviews', icon: FiStar },
  { label: 'Coupons', to: '/admin/coupons', icon: FiTag },
  { label: 'Contact Inquiries', to: '/admin/contact', icon: FiMessageSquare },
  { label: 'Newsletter Subscribers', to: '/admin/newsletter', icon: FiMail },
  { label: 'Settings', to: '/admin/settings', icon: FiSettings },
  { label: 'Profile', to: '/admin/profile', icon: FiUser },
];

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onLogout: () => void;
}

export const AdminSidebar = ({ isOpen, onClose, isMobile = false, isCollapsed = false, onToggleCollapse, onLogout }: AdminSidebarProps) => {
  const location = useLocation();

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30
      }
    },
    closed: {
      x: isMobile ? '-100%' : -280,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30
      }
    }
  };

  const overlayVariants = {
    open: {
      opacity: 1,
      transition: { duration: 0.3 }
    },
    closed: {
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        variants={sidebarVariants}
        className={`fixed top-0 z-50 h-full bg-white shadow-2xl lg:static lg:z-40 ${
          isCollapsed ? 'w-20' : 'w-72'
        } ${isMobile ? 'left-0' : 'left-0'}`}
        aria-label="Admin sidebar navigation"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-6 py-5">
            {!isCollapsed && (
              <div>
                <h2 className="text-xl font-semibold text-[#374151]">Admin Panel</h2>
                <p className="text-xs text-[#9CA3AF]">Shree Radhika Gems</p>
              </div>
            )}
            <div className="flex items-center gap-2">
              {!isMobile && onToggleCollapse && (
                <button
                  onClick={onToggleCollapse}
                  className="rounded-full p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                  {isCollapsed ? <FiChevronRight className="h-5 w-5" /> : <FiChevronLeft className="h-5 w-5" />}
                </button>
              )}
              {isMobile && (
                <button
                  onClick={onClose}
                  className="rounded-full p-2 text-[#374151] hover:bg-[#F8F3E8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  aria-label="Close sidebar"
                >
                  <FiX className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Admin navigation">
            <ul className="space-y-2" role="list">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.to;

                return (
                  <li key={item.to} role="listitem">
                    <NavLink
                      to={item.to}
                      onClick={() => isMobile && onClose()}
                      className={({ isActive: isLinkActive }) => {
                        const active = isLinkActive || isActive;
                        return `
                              group relative flex items-center gap-3 rounded-[14px] px-4 py-3.5 lg:px-5 lg:py-4
                          transition-all duration-300 ease-out
                          ${active 
                            ? 'bg-[#C9A227] text-white shadow-lg' 
                            : 'text-[#374151] hover:bg-[#F8F3E8] hover:scale-[1.03]'
                          }
                          focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:ring-offset-2
                        `;
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`Navigate to ${item.label}`}
                    >
                      {/* Active Indicator */}
                      <span 
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full bg-[#C9A227] transition-all duration-300"
                        style={{ 
                          opacity: isActive ? '1' : '0',
                          height: isActive ? '32px' : '0'
                        }}
                      />
                      
                      {/* Icon */}
                      <Icon 
                        className={`h-5 w-5 transition-colors duration-300 flex-shrink-0 ${
                          isActive ? 'text-white' : 'text-[#374151] group-hover:text-[#C9A227]'
                        }`}
                        aria-hidden="true"
                      />
                      
                      {/* Label */}
                      {!isCollapsed && (
                        <span className="font-medium text-sm whitespace-nowrap">
                          {item.label}
                        </span>
                      )}

                      {/* Chevron for active state */}
                      {!isCollapsed && isActive && (
                        <FiChevronRight 
                          className="ml-auto h-4 w-4 text-white/80"
                          aria-hidden="true"
                        />
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className="border-t border-[#E5E7EB] bg-white px-4 py-4">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-[14px] px-5 py-4 text-[#374151] transition-all duration-300 hover:bg-red-50 hover:text-red-600 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              aria-label="Logout"
            >
              <FiLogOut className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span className="font-medium text-sm">Logout</span>}
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};
