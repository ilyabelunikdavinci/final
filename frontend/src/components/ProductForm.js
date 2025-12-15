import React, { useEffect, useState } from 'react';

function ProductForm({
  onAddProduct,
  onUpdateProduct,
  editingProduct,
  clearEditing
}) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name || '');
      setPrice(
        editingProduct.price !== null && editingProduct.price !== undefined
          ? String(editingProduct.price)
          : ''
      );
      setCategory(editingProduct.category || '');
      setDescription(editingProduct.description || '');
      setErrors({});
    } else {
      setName('');
      setPrice('');
      setCategory('');
      setDescription('');
      setErrors({});
    }
  }, [editingProduct]);

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Название продукта обязательно';
    }

    if (price.trim()) {
      const numeric = Number(price);
      if (Number.isNaN(numeric)) {
        newErrors.price = 'Цена должна быть числом';
      } else if (numeric < 0) {
        newErrors.price = 'Цена не может быть отрицательной';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const payload = {
      name: name.trim(),
      price: price.trim(),
      category: category.trim(),
      description: description.trim()
    };

    if (editingProduct) {
      await onUpdateProduct(editingProduct.id, payload);
    } else {
      await onAddProduct(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div>
          <div className="form-field">
            <label className="form-label">Название</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Хлеб пшеничный"
            />
            {errors.name && (
              <p className="form-error">{errors.name}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-label">Категория</label>
            <input
              type="text"
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Выпечка, напитки и т.п."
            />
          </div>
        </div>

        <div>
          <div className="form-field">
            <label className="form-label">Цена, ₽</label>
            <input
              type="number"
              step="0.01"
              className="form-input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="например, 99.90"
            />
            {errors.price && (
              <p className="form-error">{errors.price}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-label">Описание</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Краткое описание товара"
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button type="submit" className="btn btn-primary">
          {editingProduct ? 'Сохранить изменения' : 'Добавить продукт'}
        </button>

        {editingProduct && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={clearEditing}
          >
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;
