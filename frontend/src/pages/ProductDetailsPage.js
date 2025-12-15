import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProductById } from '../api';
import { useAuth } from '../context/AuthContext';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Не удалось загрузить продукт');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  return (
    <div className="app-shell">
      <div className="app-panel">
        <header className="app-header">
          <div className="app-title-block">
            <h1>Детали продукта</h1>
            <p className="app-subtitle">Загрузка данных по GET /api/products/:id</p>
          </div>

          <div className="app-header-actions">
            <button className="btn btn-ghost" onClick={logout}>
              <span className="icon">⏏</span> Выйти
            </button>
          </div>
        </header>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>
            ← Назад
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            К списку
          </button>
        </div>

        {loading && (
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Загрузка...</p>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && product && (
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">{product.name || 'Без названия'}</div>
                <div className="card-subtitle">ID: {product.id}</div>
              </div>
            </div>

            <div style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
              <div>
                <strong>Цена:</strong>{' '}
                {product.price !== null && product.price !== undefined && product.price !== ''
                  ? `${product.price} ₽`
                  : '—'}
              </div>

              <div>
                <strong>Категория:</strong> {product.category ? product.category : '—'}
              </div>

              <div style={{ marginTop: 8 }}>
                <strong>Описание:</strong>
                <div style={{ color: 'var(--text-muted)' }}>
                  {product.description ? product.description : '—'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailsPage;
