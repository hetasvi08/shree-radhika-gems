# Admin Product Management System - Quick Start Guide

## Step-by-Step Instructions to Use the System

### Step 1: Set Environment Variables

#### Frontend Environment Variables

1. Navigate to the frontend directory:
```bash
cd apps/web
```

2. Create or edit the `.env` file:
```bash
# If .env file doesn't exist, create it
touch .env
```

3. Add the following environment variable:
```env
REACT_APP_API_BASE=http://localhost:5000/api/v1
```

**Note**: If your backend is running on a different port or URL, update `REACT_APP_API_BASE` accordingly.

#### Backend Environment Variables

1. Navigate to the backend directory:
```bash
cd apps/api
```

2. Create or edit the `.env` file:
```bash
# If .env file doesn't exist, create it
touch .env
```

3. Add the following environment variables:
```env
MONGODB_URI=mongodb://localhost:27017/shree_radhika_gems
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

**Important**: Replace `your_super_secret_jwt_key_here` with a strong, random secret key for JWT token generation.

### Step 2: Start MongoDB Database

1. **If using local MongoDB:**
```bash
# Start MongoDB service
# On Windows (if installed as service)
net start MongoDB

# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux (if installed via package manager)
sudo systemctl start mongod
```

2. **Verify MongoDB is running:**
```bash
# Connect to MongoDB
mongosh

# Or using legacy mongo command
mongo
```

3. **Create the database:**
```javascript
// In MongoDB shell
use shree_radhika_gems
db.createCollection('products')
db.createCollection('categories')
db.createCollection('subcategories')
exit
```

### Step 3: Install Dependencies

#### Frontend Dependencies

1. Navigate to frontend directory:
```bash
cd apps/web
```

2. Install dependencies:
```bash
npm install
```

3. **Optional - Install packages for enhanced export functionality:**
```bash
# For Excel export
npm install xlsx

# For PDF export
npm install jspdf jspdf-autotable
```

#### Backend Dependencies

1. Navigate to backend directory:
```bash
cd apps/api
```

2. Install dependencies:
```bash
npm install
```

### Step 4: Start the Backend Server

1. Navigate to the backend directory:
```bash
cd apps/api
```

2. Start the development server:
```bash
npm run dev
```

**Alternative commands (depending on your package.json):**
```bash
# If using nodemon
npm run dev

# If using ts-node
npm run dev

# Or directly with node
npm start
```

3. **Verify the backend is running:**
- You should see output similar to:
```
Server running on port 5000
MongoDB connected successfully
```

4. **Test the API:**
- Open your browser and visit: `http://localhost:5000/api/v1/health`
- You should see: `{"success":true,"message":"Shree Radhika Gems API is running"}`

### Step 5: Start the Frontend Development Server

1. Open a new terminal window (keep the backend running)

2. Navigate to the frontend directory:
```bash
cd apps/web
```

3. Start the development server:
```bash
npm run dev
```

**Alternative commands:**
```bash
# If using Vite
npm run dev

# If using Create React App
npm start
```

4. **Verify the frontend is running:**
- You should see output similar to:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

5. **Open the application:**
- Open your browser and visit: `http://localhost:5173` (or the port shown in terminal)

### Step 6: Create an Admin User

**Option A: Using MongoDB Shell (Quick Method)**

1. Open MongoDB shell:
```bash
mongosh
```

2. Switch to your database:
```javascript
use shree_radhika_gems
```

3. Create an admin user:
```javascript
db.users.insertOne({
  fullName: "Admin User",
  email: "admin@shreeradhikagems.com",
  password: "$2b$10$your_hashed_password_here", // You'll need to hash this
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Option B: Using Registration Form (Recommended)**

1. Navigate to the frontend application in your browser
2. Click on "Register" or "Sign Up"
3. Fill in the registration form:
   - Full Name: Admin User
   - Email: admin@shreeradhikagems.com
   - Password: YourSecurePassword123
   - Confirm Password: YourSecurePassword123
4. Submit the form

**Option C: Manually Set Admin Role in Database**

1. After registering a user, open MongoDB shell:
```bash
mongosh
use shree_radhika_gems
```

2. Find your user and update role:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

### Step 7: Log In as Admin User

1. Navigate to the frontend application: `http://localhost:5173`

2. Click on "Login" or "Sign In"

3. Enter your admin credentials:
   - Email: admin@shreeradhikagems.com (or your admin email)
   - Password: YourSecurePassword123 (or your admin password)

4. Click "Login" or "Sign In"

5. **Verify successful login:**
- You should be redirected to the dashboard or home page
- Check that you're logged in (user menu should show your name)
- Check browser console for authentication token

### Step 8: Navigate to Admin Product Dashboard

1. **Method 1: Direct URL**
   - In your browser, navigate to: `http://localhost:5173/admin/products/dashboard`

2. **Method 2: Through Navigation**
   - Look for "Admin" or "Dashboard" link in the navigation menu
   - Click on it to access the admin panel
   - Navigate to "Products" section

3. **Verify access:**
   - You should see the Product Management Dashboard
   - If you see an "Access Denied" or "Unauthorized" error:
     - Check that your user has the "admin" role in the database
     - Verify the JWT token is being sent with requests
     - Check browser console for authentication errors

### Step 9: Using the Admin Product Management System

#### Adding a New Product

1. Click the "Add Product" button (top right)
2. Fill in the form across 8 tabs:
   
   **Tab 1: Basic Info**
   - Product Name*: Enter product name (e.g., "5.21 Carat Ruby")
   - SKU*: Enter unique SKU (e.g., "RUBY-521-001")
   - Brand*: Optional brand name
   - Category*: Select from dropdown
   - Subcategory*: Select from dropdown (optional)
   - Short Description*: Brief description
   - Full Description*: Detailed product description
   - Tags*: Add tags (press Enter after each tag)

   **Tab 2: Gemstone Details**
   - Gem Type*: e.g., Ruby, Emerald, Sapphire
   - Origin*: e.g., Myanmar, Zambia, Sri Lanka
   - Carat Weight*: e.g., 5.21
   - Shape*: e.g., Oval, Round, Cushion
   - Color*: e.g., Pigeon Blood Red
   - Clarity*: e.g., VS, VVS
   - Treatment*: e.g., Heated, Unheated
   - Certification Number*: Lab certificate number
   - Certificate PDF*: Upload certificate (optional)
   - Astrological Benefits*: Describe benefits

   **Tab 3: Pricing**
   - Original Price*: Base price (e.g., 50000)
   - Sale Price*: Selling price (e.g., 45000)
   - Discount Percentage*: Auto-calculated
   - Tax*: Tax percentage (e.g., 18)
   - Shipping Charges*: Shipping cost (e.g., 500)

   **Tab 4: Inventory**
   - Stock Quantity*: Available stock (e.g., 10)
   - Low Stock Alert*: Alert threshold (e.g., 5)
   - Availability*: In Stock / Out of Stock / Pre Order

   **Tab 5: Images**
   - Drag and drop images (max 10)
   - First image is automatically set as featured
   - Click on image to set as featured
   - Click X to remove image

   **Tab 6: Videos**
   - Product Video URL*: Direct video link
   - YouTube Video URL*: YouTube embed link

   **Tab 7: SEO**
   - Meta Title*: SEO title
   - Meta Description*: SEO description
   - Keywords*: Add keywords (press Enter after each)
   - SEO URL*: Custom URL slug

   **Tab 8: Options**
   - Featured Product*: Toggle to show on homepage
   - Best Seller*: Toggle to mark as best seller
   - New Arrival*: Toggle to mark as new
   - Trending*: Toggle to mark as trending
   - Recommended*: Toggle to mark as recommended
   - Status*: Active / Draft / Out of Stock / Hidden

3. Click "Save Product" to create the product

#### Editing a Product

1. Find the product in the table
2. Click the "Edit" icon (pencil)
3. Update the desired fields
4. Click "Save Changes"

#### Managing Categories

1. Navigate to `/admin/categories-management`
2. Click "Add Category" to create new category
3. Use edit/delete icons to manage existing categories
4. Use up/down arrows to reorder

#### Exporting Products

1. Click the "Export" button on the dashboard
2. Select format:
   - 1 = CSV
   - 2 = Excel
   - 3 = PDF
3. File will download automatically

#### Bulk Operations

1. Select products using checkboxes
2. Bulk action bar appears at top
3. Choose action:
   - Activate
   - Deactivate
   - Mark Featured
   - Delete

### Step 10: Troubleshooting Common Issues

#### Backend Won't Start

**Problem**: Port 5000 already in use
```bash
# Find process using port 5000
netstat -ano | findstr :5000  # Windows
lsof -i :5000  # macOS/Linux

# Kill the process
taskkill /PID <PID> /F  # Windows
kill -9 <PID>  # macOS/Linux
```

**Problem**: MongoDB connection failed
```bash
# Check MongoDB is running
mongosh

# Check MongoDB URI in .env file
# Ensure MongoDB is accessible on the specified port
```

#### Frontend Won't Start

**Problem**: Port 5173 already in use
```bash
# Kill process and restart
# Or use different port
npm run dev -- --port 3000
```

**Problem**: API connection errors
- Check `REACT_APP_API_BASE` in frontend .env
- Verify backend is running
- Check browser console for CORS errors

#### Authentication Issues

**Problem**: "Access Denied" or "Unauthorized"
- Verify user has "admin" role in database
- Check JWT token in browser localStorage
- Verify auth middleware is working
- Check backend logs for authentication errors

**Problem**: Login not working
- Check user credentials in database
- Verify password hashing is correct
- Check JWT_SECRET is set in backend .env

#### Image Upload Not Working

**Problem**: Images not uploading
- Check uploads directory exists in backend
- Verify file permissions
- Check multer configuration
- Check browser console for upload errors

### Step 11: Production Deployment

#### Backend Deployment

1. Set production environment variables:
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://your-production-uri
JWT_SECRET=your-production-secret
PORT=5000
```

2. Build and start:
```bash
npm run build
npm start
```

#### Frontend Deployment

1. Set production environment variables:
```env
REACT_APP_API_BASE=https://your-api-domain.com/api/v1
```

2. Build for production:
```bash
npm run build
```

3. Deploy the `dist` or `build` folder to your hosting provider

### Summary Checklist

Before starting, ensure:

- [ ] MongoDB is installed and running
- [ ] Backend .env file is configured with MONGODB_URI and JWT_SECRET
- [ ] Frontend .env file is configured with REACT_APP_API_BASE
- [ ] All dependencies are installed (npm install)
- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 5173 (or your chosen port)
- [ ] Admin user exists in database with role: "admin"
- [ ] You can log in with admin credentials
- [ ] You can access /admin/products/dashboard

Once all items are checked, the system is ready to use!

## Support

If you encounter issues:
1. Check browser console for frontend errors
2. Check backend terminal for server errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB is accessible
5. Review the integration documentation: `ADMIN_PRODUCT_MANAGEMENT_INTEGRATION.md`
