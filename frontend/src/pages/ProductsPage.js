import React, { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../api';
import { useAuth } from '../context/AuthContext';

function ProductsPage() {
  const { token, logout } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingProduct, setEditingProduct] = useState(null);

  const [notification, setNotification] = useState({
    type: '',
    message: ''
  });

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить список продуктов');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    if (!notification.message) return;

    const timer = setTimeout(() => {
      setNotification({ type: '', message: '' });
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const showNotification = (type, message) => {
    setNotification({ type, message });
  };

  const handleAddProduct = async (newProductData) => {
    try {
      const createdProduct = await createProduct(newProductData, token);
      setProducts((prev) => [...prev, createdProduct]);
      showNotification('success', 'Продукт успешно добавлен');
    } catch (err) {
      console.error(err);
      showNotification(
        'error',
        err.message || 'Ошибка при добавлении продукта'
      );
    }
  };

  const handleUpdateProduct = async (id, updatedData) => {
    try {
      const updatedProduct = await updateProduct(id, updatedData, token);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? updatedProduct : p))
      );
      setEditingProduct(null);
      showNotification('success', 'Продукт успешно обновлён');
    } catch (err) {
      console.error(err);
      showNotification(
        'error',
        err.message || 'Ошибка при обновлении продукта'
      );
    }
  };

  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      'Вы действительно хотите удалить этот продукт?'
    );
    if (!confirmDelete) return;

    try {
      await deleteProduct(id, token);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showNotification('success', 'Продукт успешно удалён');
    } catch (err) {
      console.error(err);
      showNotification(
        'error',
        err.message || 'Ошибка при удалении продукта'
      );
    }
  };

  return (
    <div className="app-shell">
      <div className="app-panel">
        <header className="app-header">
          <div className="app-title-block">
            <h1>
              Управление продуктами
            </h1>
          </div>

          <div className="app-header-actions">
            <button className="btn btn-ghost" onClick={logout}>
              <span className="icon">⏏</span> Выйти
            </button>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Вы вошли как <strong>admin</strong>
            </span>
          </div>
        </header>

        {notification.message && (
          <div
            className={
              'alert ' +
              (notification.type === 'error'
                ? 'alert-error'
                : 'alert-success')
            }
          >
            {notification.message}
          </div>
        )}

        {error && (
          <div className="alert alert-error" style={{ marginBottom: 12 }}>
            {error}
          </div>
        )}

        <div className="products-layout">
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Форма продукта</div>
                <div className="card-subtitle">
                  {editingProduct
                    ? 'Режим редактирования'
                    : 'Заполните поля, чтобы добавить новый продукт'}
                </div>
              </div>
            </div>
            <ProductForm
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              editingProduct={editingProduct}
              clearEditing={() => setEditingProduct(null)}
            />
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">
                  Список продуктов ({products.length})
                </div>
                <div className="card-subtitle">
                  Все данные приходят с backend по HTTP в формате JSON.
                </div>
              </div>
            </div>

            {loading ? (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Загрузка...
              </p>
            ) : (
              <ProductList
                products={products}
                onEdit={setEditingProduct}
                onDelete={handleDeleteProduct}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;
