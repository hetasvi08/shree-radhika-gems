# Admin Product Management System - Integration Guide

## Overview

This document provides comprehensive integration instructions for the Admin Product Management System for the Shree Radhika Gems MERN stack e-commerce website.

## System Architecture

### Backend (API)
- **Location**: `apps/api/src/`
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with role-based access control

### Frontend (Web)
- **Location**: `apps/web/src/`
- **Framework**: React with TypeScript
- **State Management**: Redux Toolkit
- **UI Framework**: Tailwind CSS
- **Routing**: React Router

## Backend Implementation

### Models

The backend already includes the following models in `apps/api/src/models/`:

1. **Product.js** - Complete product schema with:
   - Basic information (name, slug, SKU, brand, description)
   - Gemstone details (type, origin, carat weight, shape, color, clarity, treatment)
   - Pricing (original price, sale price, discount, tax, shipping)
   - Inventory (stock quantity, low stock alert, availability)
   - Images (array with featured flag)
   - Videos (video URL, YouTube URL)
   - SEO (meta title, description, keywords)
   - Product options (featured, best seller, new arrival, trending, recommended)
   - Status (active, draft, out_of_stock, hidden)
   - Analytics (view count, sold count)

2. **Category.js** - Category schema with:
   - Name, slug, description
   - Image, icon
   - Status, display order
   - Soft delete support

3. **Subcategory.js** - Subcategory schema with:
   - Category reference
   - Name, slug, description
   - Image
   - Status, display order
   - Soft delete support

### Controllers

The backend controllers are located in `apps/api/src/controllers/`:

1. **productAdminController.ts** - Complete product management:
   - GET `/api/v1/admin/products` - List products with filtering, sorting, pagination
   - GET `/api/v1/admin/products/:id` - Get single product
   - POST `/api/v1/admin/products` - Create product with image upload
   - PUT `/api/v1/admin/products/:id` - Update product
   - DELETE `/api/v1/admin/products/:id` - Soft/permanent delete
   - POST `/api/v1/admin/products/:id/duplicate` - Duplicate product
   - PUT `/api/v1/admin/products/:id/status` - Change status
   - POST `/api/v1/admin/products/bulk/delete` - Bulk delete
   - POST `/api/v1/admin/products/bulk/status` - Bulk status update
   - POST `/api/v1/admin/products/bulk/featured` - Bulk featured update
   - POST `/api/v1/admin/products/bulk/category` - Bulk category update
   - GET `/api/v1/admin/products/analytics/overview` - Product analytics
   - GET `/api/v1/admin/products/export/csv` - Export to CSV
   - GET `/api/v1/admin/products/export/json` - Export to JSON

2. **categoryAdminController.ts** - Category management:
   - GET `/api/v1/admin/categories` - List categories
   - GET `/api/v1/admin/categories/:id` - Get single category
   - POST `/api/v1/admin/categories` - Create category
   - PUT `/api/v1/admin/categories/:id` - Update category
   - DELETE `/api/v1/admin/categories/:id` - Delete category
   - PUT `/api/v1/admin/categories/reorder` - Reorder categories

### Routes

The backend routes are already integrated in `apps/api/src/routes/adminRoutes.ts`:
- All admin routes are protected with `requireAuth` and `requireRole('admin')` middleware
- Product routes are mounted at `/api/v1/admin/products`
- Category routes are mounted at `/api/v1/admin/categories`
- Subcategory routes are mounted at `/api/v1/admin/subcategories`

## Frontend Implementation

### Redux State Management

The Redux slice is located at `apps/web/src/features/admin/adminProductSlice.ts`:

**State Structure:**
```typescript
{
  products: Product[],
  categories: Category[],
  subcategories: Subcategory[],
  selectedProduct: Product | null,
  loading: boolean,
  error: string | null,
  pagination: {
    page: number,
    limit: number,
    total: number,
    pages: number
  },
  filters: ProductFilters,
  selectedProducts: string[],
  analytics: ProductAnalytics | null
}
```

**Available Actions:**
- `fetchProducts` - Load products with filters
- `fetchProduct` - Load single product
- `createProduct` - Create new product
- `updateProduct` - Update existing product
- `deleteProduct` - Delete product
- `duplicateProduct` - Duplicate product
- `bulkActionProducts` - Perform bulk operations
- `fetchCategories` - Load categories
- `fetchSubcategories` - Load subcategories
- `fetchProductAnalytics` - Load analytics data
- `setFilters` - Update search filters
- `clearFilters` - Reset filters
- `setSelectedProducts` - Set selected products
- `toggleProductSelection` - Toggle product selection
- `clearSelectedProducts` - Clear selection

### Components

**ImageUpload Component** (`apps/web/src/components/ImageUpload.tsx`):
- Drag and drop image upload
- Image preview grid
- Featured image management
- Remove images
- Maximum image limit (configurable)

### Pages

**ProductDashboard** (`apps/web/src/pages/admin/ProductDashboard.tsx`):
- Product table with all fields
- Analytics cards (total, active, out of stock, featured, best sellers, low stock)
- Search by name, SKU, certificate number
- Filters (category, status, stock, featured)
- Sorting (newest, name, price, stock)
- Pagination (10, 25, 50, 100 per page)
- Bulk actions (delete, activate, deactivate, mark featured)
- Export functionality (CSV, Excel, PDF)
- Product actions (view, edit, duplicate, delete)

**AddProduct** (`apps/web/src/pages/admin/AddProduct.tsx`):
- Tabbed form with 8 sections:
  1. Basic Info (name, slug, SKU, brand, category, subcategory, tags, descriptions)
  2. Gemstone Details (type, origin, carat weight, shape, color, clarity, treatment, certificate)
  3. Pricing (original price, sale price, discount, tax, shipping)
  4. Inventory (stock quantity, low stock alert, availability)
  5. Images (drag & drop upload with preview)
  6. Videos (video URL, YouTube URL)
  7. SEO (meta title, description, keywords, SEO URL)
  8. Options (featured, best seller, new arrival, trending, recommended, status)

**EditProduct** (`apps/web/src/pages/admin/EditProduct.tsx`):
- Same functionality as AddProduct
- Pre-populated with existing product data
- Updates instead of creates

**CategoryManagement** (`apps/web/src/pages/admin/CategoryManagement.tsx`):
- Category list with search and filters
- CRUD operations
- Reorder functionality
- Status management

**SubcategoryManagement** (`apps/web/src/pages/admin/SubcategoryManagement.tsx`):
- Subcategory list with category filter
- CRUD operations
- Reorder functionality
- Status management

### Routing

The admin routes are integrated in `apps/web/src/App.tsx`:

```typescript
// Product Management
/admin/products/dashboard - Product Dashboard
/admin/products/new - Add Product
/admin/products/:id/edit-new - Edit Product

// Category Management
/admin/categories-management - Category Management
/admin/subcategories-management - Subcategory Management
```

All routes are protected with `ProtectedRoute` component requiring admin role.

## Environment Variables

Add the following to your `.env` file:

```env
# API Configuration
REACT_APP_API_BASE=http://localhost:5000/api/v1

# Backend Configuration (in apps/api/.env)
MONGODB_URI=mongodb://localhost:27017/shree_radhika_gems
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
```

## Integration Steps

### 1. Backend Setup (Already Complete)

The backend routes and controllers are already integrated in:
- `apps/api/src/routes/adminRoutes.ts`
- `apps/api/src/controllers/productAdminController.ts`
- `apps/api/src/controllers/categoryAdminController.ts`

### 2. Frontend Setup (Already Complete)

The frontend pages and Redux slice are already integrated in:
- `apps/web/src/features/admin/adminProductSlice.ts`
- `apps/web/src/pages/admin/ProductDashboard.tsx`
- `apps/web/src/pages/admin/AddProduct.tsx`
- `apps/web/src/pages/admin/EditProduct.tsx`
- `apps/web/src/pages/admin/CategoryManagement.tsx`
- `apps/web/src/pages/admin/SubcategoryManagement.tsx`
- `apps/web/src/components/ImageUpload.tsx`
- `apps/web/src/utils/exportUtils.ts`

### 3. Store Configuration (Already Complete)

The Redux store is updated in `apps/web/src/store.ts`:
```typescript
import adminProductReducer from './features/admin/adminProductSlice';

export const store = configureStore({
  reducer: {
    // ... other reducers
    adminProducts: adminProductReducer
  }
});
```

### 4. App Routes (Already Complete)

The admin routes are added to `apps/web/src/App.tsx` with proper protection.

## Usage Instructions

### Accessing the Admin System

1. Log in as an admin user
2. Navigate to `/admin/products/dashboard`
3. You will see the Product Management Dashboard

### Adding a New Product

1. Click "Add Product" button
2. Fill in the form across 8 tabs:
   - **Basic Info**: Product name, SKU, category, descriptions
   - **Gemstone Details**: Type, origin, carat weight, certification
   - **Pricing**: Original price, sale price, discount
   - **Inventory**: Stock quantity, low stock alert
   - **Images**: Drag and drop images (max 10)
   - **Videos**: Add video URLs
   - **SEO**: Meta information for search engines
   - **Options**: Featured flags and product status
3. Click "Save Product"

### Editing a Product

1. Click the "Edit" icon on any product row
2. Update the desired fields
3. Click "Save Changes"

### Managing Categories

1. Navigate to `/admin/categories-management`
2. Add, edit, or delete categories
3. Use the reorder buttons to change display order

### Exporting Products

1. Click the "Export" button on the Product Dashboard
2. Select format (CSV, Excel, or PDF)
3. The file will download automatically

### Bulk Operations

1. Select products using the checkboxes
2. Click the bulk action bar that appears
3. Choose action (delete, activate, deactivate, mark featured)

## API Endpoints Reference

### Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/admin/products` | List products | Admin |
| GET | `/api/v1/admin/products/:id` | Get single product | Admin |
| POST | `/api/v1/admin/products` | Create product | Admin |
| PUT | `/api/v1/admin/products/:id` | Update product | Admin |
| DELETE | `/api/v1/admin/products/:id` | Delete product | Admin |
| POST | `/api/v1/admin/products/:id/duplicate` | Duplicate product | Admin |
| PUT | `/api/v1/admin/products/:id/status` | Change status | Admin |
| POST | `/api/v1/admin/products/bulk/delete` | Bulk delete | Admin |
| POST | `/api/v1/admin/products/bulk/status` | Bulk status update | Admin |
| POST | `/api/v1/admin/products/bulk/featured` | Bulk featured update | Admin |
| POST | `/api/v1/admin/products/bulk/category` | Bulk category update | Admin |
| GET | `/api/v1/admin/products/analytics/overview` | Get analytics | Admin |
| GET | `/api/v1/admin/products/export/csv` | Export CSV | Admin |
| GET | `/api/v1/admin/products/export/json` | Export JSON | Admin |

### Categories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/admin/categories` | List categories | Admin |
| GET | `/api/v1/admin/categories/:id` | Get single category | Admin |
| POST | `/api/v1/admin/categories` | Create category | Admin |
| PUT | `/api/v1/admin/categories/:id` | Update category | Admin |
| DELETE | `/api/v1/admin/categories/:id` | Delete category | Admin |
| PUT | `/api/v1/admin/categories/reorder` | Reorder categories | Admin |

### Subcategories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/admin/subcategories` | List subcategories | Admin |
| GET | `/api/v1/admin/subcategories/:id` | Get single subcategory | Admin |
| POST | `/api/v1/admin/subcategories` | Create subcategory | Admin |
| PUT | `/api/v1/admin/subcategories/:id` | Update subcategory | Admin |
| DELETE | `/api/v1/admin/subcategories/:id` | Delete subcategory | Admin |
| PUT | `/api/v1/admin/subcategories/reorder` | Reorder subcategories | Admin |

## Features Summary

### ✅ Implemented Features

1. **Product Management**
   - Full CRUD operations
   - Product duplication
   - Soft delete and permanent delete
   - Status management (active, draft, out_of_stock, hidden)

2. **Category Management**
   - Full CRUD operations
   - Reorder functionality
   - Status management
   - Subcategory support

3. **Search & Filtering**
   - Search by name, SKU, certificate number
   - Filter by category, status, stock level, featured
   - Sort by newest, name, price, stock

4. **Pagination**
   - Configurable page size (10, 25, 50, 100)
   - Page navigation
   - Total count display

5. **Bulk Operations**
   - Bulk delete
   - Bulk status change
   - Bulk featured toggle
   - Bulk category change

6. **Analytics Dashboard**
   - Total products count
   - Active products count
   - Out of stock count
   - Featured products count
   - Best sellers count
   - Low stock products count
   - Products by category
   - Stock report
   - Monthly product additions

7. **Export Functionality**
   - CSV export
   - Excel export (uses CSV as fallback)
   - PDF export (requires jsPDF packages)

8. **Image Upload**
   - Drag and drop interface
   - Image preview
   - Featured image management
   - Multiple image support (max 10)

9. **Security**
   - JWT authentication
   - Role-based access control (admin only)
   - Protected routes

10. **Premium UI**
    - White background with gold (#C9A227) accents
    - Modern table design
    - Responsive layout
    - Loading states
    - Error handling

### 📋 Optional Enhancements

The following features can be added later:

1. **PDF Export Enhancement**
   - Install packages: `npm install jspdf jspdf-autotable`
   - Update `apps/web/src/utils/exportUtils.ts` to use full PDF generation

2. **Excel Export Enhancement**
   - Install package: `npm install xlsx`
   - Update `apps/web/src/utils/exportUtils.ts` to use full Excel generation

3. **Image Upload Enhancement**
   - Implement server-side image upload
   - Add image compression
   - Add image optimization
   - Add cloud storage integration (S3, Cloudinary)

4. **Category/Subcategory Forms**
   - Create dedicated Add/Edit forms for categories
   - Create dedicated Add/Edit forms for subcategories

5. **Advanced Analytics**
   - Add charts using Chart.js or Recharts
   - Add date range filters
   - Add comparative analytics

## Troubleshooting

### Common Issues

1. **API Connection Error**
   - Ensure `REACT_APP_API_BASE` is set correctly
   - Verify backend server is running
   - Check CORS configuration

2. **Authentication Error**
   - Ensure JWT token is valid
   - Check user has admin role
   - Verify auth middleware is working

3. **Image Upload Not Working**
   - Ensure uploads directory exists
   - Check file upload permissions
   - Verify multer configuration

4. **Export Not Working**
   - For PDF/Excel, install required packages
   - Check browser download permissions
   - Verify data is being fetched correctly

## Support

For issues or questions:
1. Check the API logs in the backend console
2. Check browser console for frontend errors
3. Verify all environment variables are set
4. Ensure MongoDB is running and accessible

## Conclusion

The Admin Product Management System is fully integrated and ready to use. All backend routes, controllers, and frontend components are in place. The system provides a comprehensive solution for managing products, categories, and subcategories with a premium UI and robust functionality.
