import { useState } from 'react';
import { PlusIcon, RefreshIcon } from './Icons';

const ProductForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    inStock: true,
    category: 'Other'
  });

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
      // Réinitialiser le formulaire
      setFormData({
        name: '',
        description: '',
        price: '',
        inStock: true,
        category: 'Other'
      });
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Nom du produit *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            minLength={3}
          />
        </div>
        <div className="form-group">
          <label htmlFor="price">Prix (FCFA) *</label>
          <input
            type="number"
            id="price"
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
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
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
          <label htmlFor="category">Catégorie</label>
          <select
            id="category"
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
          <label htmlFor="inStock">Disponibilité</label>
          <select
            id="inStock"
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
        <PlusIcon size={16} />
        <span>Ajouter le produit</span>
      </button>
      <button
        type="button"
        className="btn btn-secondary btn-with-icon"
        onClick={() => setFormData({
          name: '',
          description: '',
          price: '',
          inStock: true,
          category: 'Other'
        })}
      >
        <RefreshIcon size={16} />
        <span>Réinitialiser</span>
      </button>
    </form>
  );
};

export default ProductForm;
