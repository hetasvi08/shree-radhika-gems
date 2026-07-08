import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AdminLayout } from './components/admin/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CertificatePage } from './pages/CertificatePage';
import { AstrologyPage } from './pages/AstrologyPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerDashboard } from './pages/dashboard/CustomerDashboard';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { DealerDashboard } from './pages/dashboard/DealerDashboard';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { OrderDetailsPage } from './pages/OrderDetailsPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { ShippingReturnsPage } from './pages/ShippingReturnsPage';
import { PaymentOptionsPage } from './pages/PaymentOptionsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { FooterInfoPage } from './pages/FooterInfoPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard as NewAdminDashboard } from './pages/admin/AdminDashboard';
import { ProductList } from './pages/admin/ProductList';
import { ProductForm } from './pages/admin/ProductForm';
import { ProductView } from './pages/admin/ProductView';
import { CategoryList } from './pages/admin/CategoryList';
import { AnalyticsDashboard } from './pages/admin/AnalyticsDashboard';
import { OrderList } from './pages/admin/OrderList';
import { CustomerList } from './pages/admin/CustomerList';
import { CertificateList } from './pages/admin/CertificateList';
import { ConsultationList } from './pages/admin/ConsultationList';
import { BlogList } from './pages/admin/BlogList';
import { ReviewList } from './pages/admin/ReviewList';
import { CouponList } from './pages/admin/CouponList';
import { ContactList } from './pages/admin/ContactList';
import { NewsletterList } from './pages/admin/NewsletterList';
import { Settings } from './pages/admin/Settings';
import { AdminProfile } from './pages/admin/AdminProfile';
import { ProductDashboard } from './pages/admin/ProductDashboard';
import { AddProduct } from './pages/admin/AddProduct';
import { EditProduct } from './pages/admin/EditProduct';
import { CategoryManagement } from './pages/admin/CategoryManagement';
import { SubcategoryManagement } from './pages/admin/SubcategoryManagement';

export const App = () => (
  <>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/about" element={<Layout><AboutPage /></Layout>} />
      <Route path="/categories" element={<Layout><CategoriesPage /></Layout>} />
      <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
      <Route path="/products/:slug" element={<Layout><ProductDetailPage /></Layout>} />
      <Route path="/certificate-verification" element={<Layout><CertificatePage /></Layout>} />
      <Route path="/astrology-recommendation" element={<Layout><AstrologyPage /></Layout>} />
      <Route path="/consultation" element={<Layout><ConsultationPage /></Layout>} />
      <Route path="/blog" element={<Layout><BlogPage /></Layout>} />
      <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
      <Route path="/cart" element={<Layout><CartPage /></Layout>} />
      <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
      <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />
      <Route path="/login" element={<Layout><LoginPage /></Layout>} />
      <Route path="/register" element={<Layout><RegisterPage /></Layout>} />
      <Route path="/forgot-password" element={<Layout><ForgotPasswordPage /></Layout>} />
      <Route path="/shipping-returns" element={<Layout><ShippingReturnsPage /></Layout>} />
      <Route path="/payment-options" element={<Layout><PaymentOptionsPage /></Layout>} />
      <Route path="/privacy" element={<Layout><PrivacyPolicyPage /></Layout>} />
      <Route path="/terms" element={<Layout><TermsPage /></Layout>} />
      <Route
        path="/founder"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="The Founder"
              title="Built around trust, sourcing, and verified craftsmanship"
              description="Learn more about the values behind the collection and the buying experience."
              points={[
                'Every product page is designed to put origin, quality, and support details within easy reach.',
                'The team prioritizes clear communication for custom orders, premium watches, and gemstone inquiries.',
                'Customer service, order updates, and after-sale support remain central to the brand experience.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/faqs"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="FAQ"
              title="Answers to common product, order, and support questions"
              description="Use this page for quick guidance before contacting the team."
              points={[
                'Product availability, customization, and pricing can vary by style, stone setting, and order requirements.',
                'Orders move through confirmation, preparation, quality review, dispatch, and delivery tracking.',
                'For urgent questions, use the contact page or WhatsApp support link.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/refund-policy"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Refund Policy"
              title="Clear refund guidance for eligible orders"
              description="Refund and return eligibility depends on product condition, customization status, and inspection results."
              points={[
                'Contact support quickly after delivery if there is a concern with an order.',
                'Custom, resized, or specially sourced products may have limited refund eligibility.',
                'Approved refunds are processed after the item is reviewed and accepted by the team.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/developer-info"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Developer Info"
              title="Website and platform information"
              description="Technical and operational information for the ecommerce experience."
              points={[
                'The storefront supports product browsing, account flows, protected dashboards, orders, and admin management.',
                'For website issues, share the page URL, device, browser, and a screenshot when contacting support.',
                'Feature requests and integration questions can be submitted through the contact page.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/ring-size"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Ring Size"
              title="Find your ring size before placing an order"
              description="Use careful measurement and confirm sizing before custom jewelry work begins."
              points={[
                'Measure an existing ring from the inside edge or use a professional ring sizer for best accuracy.',
                'Finger size can change slightly with temperature, time of day, and fit preference.',
                'Contact support before ordering if you are choosing between two sizes.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/jewelry-care"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Jewelry Care"
              title="Care guidance for daily wear and long-term shine"
              description="Good storage and cleaning habits help preserve the finish and setting."
              points={[
                'Avoid harsh chemicals, abrasive surfaces, and heavy impact during daily wear.',
                'Store pieces separately to reduce scratching and protect stones or settings.',
                'Use professional cleaning and inspection for premium or heavily set pieces.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/order-process"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Order Process"
              title="From inquiry to delivery tracking"
              description="Each order follows a clear flow so buyers know what is happening next."
              points={[
                'Choose a product, confirm details, and complete checkout or submit an inquiry for custom work.',
                'The team verifies availability, prepares the order, and completes quality checks.',
                'Tracking or status updates are shared once dispatch is arranged.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/diamond-size-chart"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Diamond Size Chart"
              title="Compare diamond size, setting style, and visual presence"
              description="Stone size appearance depends on cut, setting, and watch or jewelry proportions."
              points={[
                'Carat weight measures weight, while visual size depends on cut dimensions and setting layout.',
                'Baguette, round, and mixed settings can create different coverage at the same total weight.',
                'Ask for product-specific sizing details when comparing custom layouts.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/moissanite-diamond-size-chart"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Moissanite vs Diamond Size Chart"
              title="Understand size and appearance differences"
              description="Moissanite and diamond can differ in brilliance, weight, and visual effect."
              points={[
                'Stone dimensions and setting coverage are usually more useful than weight alone.',
                'Moissanite can provide a bright look with a different light return from diamond.',
                'Compare product photos and specifications before choosing a stone type.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/moissanite-lab-grown"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Moissanite vs Lab Grown"
              title="Compare two popular modern stone options"
              description="Both options can work well, but they differ in composition, look, and buyer priorities."
              points={[
                'Lab grown diamonds are diamonds with the same core material as mined diamonds.',
                'Moissanite is a different gemstone with strong sparkle and a different optical character.',
                'The best choice depends on budget, appearance preference, and product use.'
              ]}
            />
          </Layout>
        }
      />
      <Route
        path="/diamond-vs-diamond"
        element={
          <Layout>
            <FooterInfoPage
              eyebrow="Diamond vs Diamond"
              title="Compare diamond options with practical criteria"
              description="Diamond comparisons should consider cut, clarity, color, certification, and setting quality."
              points={[
                'Cut quality strongly affects sparkle and visual performance.',
                'Color and clarity should be evaluated alongside setting style and total budget.',
                'Certification and clear product documentation help buyers compare options confidently.'
              ]}
            />
          </Layout>
        }
      />
      
      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />
      
      {/* Protected Routes */}
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Layout><ProfilePage /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/my-orders" 
        element={
          <ProtectedRoute requiredRole="customer">
            <Layout><MyOrdersPage /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/my-orders/:id" 
        element={
          <ProtectedRoute requiredRole="customer">
            <Layout><OrderDetailsPage /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/my-orders/:id/track" 
        element={
          <ProtectedRoute requiredRole="customer">
            <Layout><TrackOrderPage /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Layout><CustomerDashboard /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dealer" 
        element={
          <ProtectedRoute requiredRole="dealer">
            <Layout><DealerDashboard /></Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Admin Routes */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><NewAdminDashboard /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products/add" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductForm /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products/edit/:id" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductForm isEdit /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route
        path="/admin/products/:id"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductView /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products/:id/edit"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductForm isEdit /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><AnalyticsDashboard /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route 
        path="/admin/categories" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><CategoryList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/orders" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><OrderList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/customers" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><CustomerList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/certificates" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><CertificateList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/consultations" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ConsultationList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/blog" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><BlogList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/reviews" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ReviewList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/coupons" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><CouponList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/contact" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ContactList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/newsletter" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><NewsletterList /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/settings" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><Settings /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/profile" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><AdminProfile /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products/dashboard" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><ProductDashboard /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products/new" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><AddProduct /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products/:id/edit-new" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><EditProduct /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/categories-management" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><CategoryManagement /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/subcategories-management" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout><SubcategoryManagement /></AdminLayout>
          </ProtectedRoute>
        } 
      />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
);
