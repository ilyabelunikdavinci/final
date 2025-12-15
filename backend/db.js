const path = require('path');
const Database = require('better-sqlite3');

const DB_FILE = path.join(__dirname, 'products.db');
const db = new Database(DB_FILE);

function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NULL,
      category TEXT DEFAULT '',
      description TEXT DEFAULT ''
    );
  `);
}

function getAllProducts() {
  return db.prepare('SELECT * FROM products ORDER BY id ASC').all();
}

function getProductById(id) {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
}

function createProduct({ name, price, category, description }) {
  const stmt = db.prepare(`
    INSERT INTO products (name, price, category, description)
    VALUES (?, ?, ?, ?)
  `);

  const info = stmt.run(
    name,
    price === undefined ? null : price,
    category || '',
    description || ''
  );

  return getProductById(info.lastInsertRowid);
}

function updateProduct(id, { name, price, category, description }) {
  const stmt = db.prepare(`
    UPDATE products
    SET name = ?, price = ?, category = ?, description = ?
    WHERE id = ?
  `);

  stmt.run(
    name,
    price === undefined ? null : price,
    category || '',
    description || '',
    id
  );

  return getProductById(id);
}

function deleteProduct(id) {
  const existing = getProductById(id);
  if (!existing) return null;

  db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return existing;
}

module.exports = {
  initDb,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
