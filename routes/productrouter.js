const express = require('express');
const router = express.Router();
const { isAuth, isAdmin } = require('../middelwares/authmiddlewar');
const {
  addProduct,
  getProducts,
  getProductsByCategory,
  updateProduct,
  deleteProduct
} = require('../controllers/productcontroller');

// Admin only routes
router.post('/add', isAuth, isAdmin, addProduct);
router.put('/update/:id', isAuth, isAdmin, updateProduct);
router.delete('/delete/:id', isAuth, isAdmin, deleteProduct);

// Public / Staff routes
router.get('/all', isAuth, getProducts);
router.get('/category/:category', isAuth, getProductsByCategory);

module.exports = router;
