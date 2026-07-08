const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  bulkActions,
  getProductAnalytics,
  duplicateProduct
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

// All routes are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

// Product routes
router.route('/')
  .get(getProducts)
  .post(createProduct);

router.route('/analytics')
  .get(getProductAnalytics);

router.route('/bulk')
  .post(bulkActions);

router.route('/:id')
  .get(getProduct)
  .put(updateProduct)
  .delete(deleteProduct);

router.route('/:id/duplicate')
  .post(duplicateProduct);

module.exports = router;
