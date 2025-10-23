const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="product-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
        <h3 className="product-name">{product.name}</h3>
        <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
          {product.inStock ? '✅ En stock' : '❌ Rupture'}
        </span>
      </div>

      <p className="product-description">{product.description}</p>

      <div className="product-price">{product.price.toFixed(2)} FCFA</div>

      {product.category && (
        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '10px' }}>
          📦 {product.category}
        </div>
      )}

      <div className="product-actions">
        <button onClick={onEdit} className="btn" style={{ flex: 1 }}>
          ✏️ Modifier
        </button>
        <button onClick={onDelete} className="btn btn-danger" style={{ flex: 1 }}>
          🗑️ Supprimer
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
