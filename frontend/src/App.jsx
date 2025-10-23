import { Toaster } from 'react-hot-toast';
import { useProducts } from './hooks/useProducts';
import Statistics from './components/Statistics';
import ProductCard from './components/ProductCard';
import ProductForm from './components/ProductForm';
import EditForm from './components/EditForm';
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
    <div className="min-h-screen bg-gradient">
      <Toaster position="top-right" />

      <div className="container">
        <h1 className="title">Gestion des produits</h1>

        <Statistics products={products} />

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

        <div className="section">
          <h2 className="section-title">Produits ({products.length})</h2>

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
