import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  partialUpdateProduct,
  deleteProduct
} from '../controller/productController.js';

const router = express.Router();

// Rotas
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.patch('/:id', partialUpdateProduct);
router.delete('/:id', deleteProduct);

export default router;