const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const logger = require('./middleware/logger');

const {
  initDb,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('./db');

const createAuthRouter = require('./routes/auth');
const createProductsRouter = require('./routes/products');

const app = express();
const PORT = 3001;

const JWT_SECRET = 'super-secret-key-change-me';

const DEMO_USER = {
  username: 'admin',
  password: 'QWE!@#ASD123'
};

app.use(express.json());
app.use(cors());
app.use(logger);

initDb();

// JWT middleware
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      console.error('JWT verify error:', err);
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    req.user = payload;
    next();
  });
}

// Routes
app.use('/api', createAuthRouter({ JWT_SECRET, DEMO_USER, authMiddleware }));

app.use(
  '/api/products',
  createProductsRouter({
    authMiddleware,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
  })
);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
