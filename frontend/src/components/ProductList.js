import React from 'react';
import { useNavigate } from 'react-router-dom';

function ProductList({ products, onEdit, onDelete }) {
  const navigate = useNavigate();

  if (!products.length) {
    return (
      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        Список продуктов пуст. Добавьте первый продукт
      </p>
    );
  }

  return (
    <ul className="products-list">
      {products.map((product) => (
        <li key={product.id} className="product-item">
          <div className="product-main">
            <div>
              <span className="product-name">{product.name}</span>
              {product.price !== null && product.price !== undefined && (
                <span className="product-price">{product.price} ₽</span>
              )}
            </div>
            {product.category && (
              <div className="product-meta">Категория: {product.category}</div>
            )}
            {product.description && (
              <p className="product-description">{product.description}</p>
            )}
          </div>

          <div className="product-actions">
            <button
              className="btn btn-ghost"
              onClick={() => navigate(`/products/${product.id}`)}
            >
              Подробнее
            </button>

            <button className="btn btn-ghost" onClick={() => onEdit(product)}>
              Редактировать
            </button>

            <button className="btn btn-danger" onClick={() => onDelete(product.id)}>
              Удалить
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
