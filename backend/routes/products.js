const express = require('express');

function createProductsRouter({
  authMiddleware,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
}) {
  const router = express.Router();

  // GET /api/products
  router.get('/', (req, res) => {
    try {
      res.json(getAllProducts());
    } catch (err) {
      console.error('Error reading products:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // GET /api/products/:id
  router.get('/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'Invalid id' });
      }

      const product = getProductById(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.json(product);
    } catch (err) {
      console.error('Error reading product by id:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // POST /api/products (JWT)
  router.post('/', authMiddleware, (req, res) => {
    try {
      const { name, price, category, description } = req.body;

      if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Field "name" is required' });
      }

      const numericPrice =
        price === undefined || price === null || price === ''
          ? null
          : Number(price);

      if (numericPrice !== null && Number.isNaN(numericPrice)) {
        return res
          .status(400)
          .json({ error: 'Field "price" must be a number if provided' });
      }

      const created = createProduct({
        name: name.trim(),
        price: numericPrice,
        category: category ? String(category).trim() : '',
        description: description ? String(description).trim() : ''
      });

      res.status(201).json(created);
    } catch (err) {
      console.error('Error creating product:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // PUT /api/products/:id (JWT)
  router.put('/:id', authMiddleware, (req, res) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'Invalid id' });
      }

      const { name, price, category, description } = req.body;

      if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Field "name" is required' });
      }

      const numericPrice =
        price === undefined || price === null || price === ''
          ? null
          : Number(price);

      if (numericPrice !== null && Number.isNaN(numericPrice)) {
        return res
          .status(400)
          .json({ error: 'Field "price" must be a number if provided' });
      }

      const existing = getProductById(id);
      if (!existing) {
        return res.status(404).json({ error: 'Product not found' });
      }

      const updated = updateProduct(id, {
        name: name.trim(),
        price: numericPrice,
        category: category ? String(category).trim() : '',
        description: description ? String(description).trim() : ''
      });

      res.json(updated);
    } catch (err) {
      console.error('Error updating product:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // DELETE /api/products/:id (JWT)
  router.delete('/:id', authMiddleware, (req, res) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'Invalid id' });
      }

      const deleted = deleteProduct(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.json({ message: 'Product deleted', product: deleted });
    } catch (err) {
      console.error('Error deleting product:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  return router;
}

module.exports = createProductsRouter;
