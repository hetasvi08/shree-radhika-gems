const express = require('express');
const router = express.Router();
const {
  getSubcategories,
  getSubcategory,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory,
  reorderSubcategories
} = require('../controllers/subcategoryController');
const { protect, authorize } = require('../middleware/auth');

// All routes are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

// Subcategory routes
router.route('/')
  .get(getSubcategories)
  .post(createSubcategory);

router.route('/reorder')
  .put(reorderSubcategories);

router.route('/:id')
  .get(getSubcategory)
  .put(updateSubcategory)
  .delete(deleteSubcategory);

module.exports = router;
