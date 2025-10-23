import { useState, useEffect } from 'react';
import { SaveIcon, XIcon } from './Icons';

const EditForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    inStock: true,
    category: 'Other'
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        inStock: product.inStock ?? true,
        category: product.category || 'Other'
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value === 'true' ? true : value === 'false' ? false : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit({
        ...formData,
        price: parseFloat(formData.price)
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    }
  };

  return (
    <div className="section" style={{ border: '2px solid var(--color-primary)' }}>
      <h2 className="section-title">Modifier le produit</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="edit-name">Nom du produit *</label>
            <input
              type="text"
              id="edit-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              minLength={3}
            />
          </div>
          <div className="form-group">
            <label htmlFor="edit-price">Prix (FCFA) *</label>
            <input
              type="number"
              id="edit-price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="edit-description">Description *</label>
          <textarea
            id="edit-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            minLength={10}
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="edit-category">Catégorie</label>
            <select
              id="edit-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Electronics">Électronique</option>
              <option value="Clothing">Vêtements</option>
              <option value="Food">Alimentation</option>
              <option value="Books">Livres</option>
              <option value="Other">Autre</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-inStock">Disponibilité</label>
            <select
              id="edit-inStock"
              name="inStock"
              value={formData.inStock}
              onChange={handleChange}
            >
              <option value={true}>En stock</option>
              <option value={false}>Rupture de stock</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-with-icon">
          <SaveIcon size={16} />
          <span>Sauvegarder</span>
        </button>
        <button type="button" className="btn btn-secondary btn-with-icon" onClick={onCancel}>
          <XIcon size={16} />
          <span>Annuler</span>
        </button>
      </form>
    </div>
  );
};

export default EditForm;
