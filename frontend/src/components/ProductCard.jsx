import { EditIcon, TrashIcon, CheckCircleIcon, AlertCircleIcon } from './Icons';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`)) {
      onDelete();
    }
  };

  return (
    <div className="product-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
        <h3 className="product-name">{product.name}</h3>
        <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
          {product.inStock ? (
            <>
              <CheckCircleIcon size={14} />
              <span>En stock</span>
            </>
          ) : (
            <>
              <AlertCircleIcon size={14} />
              <span>Rupture</span>
            </>
          )}
        </span>
      </div>

      {product.category && (
        <div className="product-category">{product.category}</div>
      )}

      <p className="product-description">{product.description}</p>

      <div className="product-price">{product.price.toLocaleString('fr-FR')} FCFA</div>

      <div className="product-actions">
        <button onClick={onEdit} className="btn btn-with-icon">
          <EditIcon size={16} />
          <span>Modifier</span>
        </button>
        <button onClick={handleDelete} className="btn btn-danger btn-with-icon">
          <TrashIcon size={16} />
          <span>Supprimer</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
