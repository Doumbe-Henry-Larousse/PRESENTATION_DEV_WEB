import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import toast from 'react-hot-toast';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async (filters = {}) => {
    try {
      setLoading(true);
      const response = await productAPI.getAll(filters);
      setProducts(response.data.products || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      toast.error('Erreur de chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (productData) => {
    try {
      const response = await productAPI.create(productData);
      setProducts([response.data.product, ...products]);
      toast.success('Produit créé avec succès');
      return response.data.product;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erreur de création');
      throw err;
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      const response = await productAPI.update(id, productData);
      setProducts(products.map(p => p._id === id ? response.data.product : p));
      toast.success('Produit modifié');
      return response.data.product;
    } catch (err) {
      toast.error('Erreur de modification');
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await productAPI.delete(id);
      setProducts(products.filter(p => p._id !== id));
      toast.success('Produit supprimé');
    } catch (err) {
      toast.error('Erreur de suppression');
      throw err;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  };
};
