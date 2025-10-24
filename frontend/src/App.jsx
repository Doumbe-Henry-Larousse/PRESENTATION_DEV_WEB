import { Toaster } from 'react-hot-toast';
import { useProducts } from './hooks/useProducts';
import Statistics from './components/Statistics';
import ProductCard from './components/ProductCard';
import ProductForm from './components/ProductForm';
import EditForm from './components/EditForm';
import { LayersIcon } from './components/Icons';
import { useState } from 'react';

function App() {
  const { products, loading, createProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);

  const handleEdit = (product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdate = async (updatedData) => {
    await updateProduct(editingProduct._id, updatedData);
    setEditingProduct(null);
  };

  return (
    <div className="bg-gradient">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-logo">
            <LayersIcon size={28} />
            <h1 className="header-title">Gestion des Produits</h1>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="container">
        {/* Statistics Cards */}
        <Statistics products={products} />

        {/* Form Section */}
        {editingProduct ? (
          <EditForm
            product={editingProduct}
            onSubmit={handleUpdate}
            onCancel={() => setEditingProduct(null)}
          />
        ) : (
          <div className="section">
            <h2 className="section-title">Ajouter un produit</h2>
            <ProductForm onSubmit={createProduct} />
          </div>
        )}

        {/* Products List */}
        <div className="section">
          <h2 className="section-title">Liste des produits ({products.length})</h2>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Chargement des produits...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="loading">Aucun produit disponible</div>
          ) : (
            <div className="product-grid">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={() => handleEdit(product)}
                  onDelete={() => deleteProduct(product._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
