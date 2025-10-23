import { LayersIcon, CheckCircleIcon, AlertCircleIcon, DollarSignIcon } from './Icons';

const Statistics = ({ products }) => {
  const total = products.length;
  const inStock = products.filter(p => p.inStock).length;
  const outOfStock = total - inStock;
  const avgPrice = total > 0
    ? (products.reduce((sum, p) => sum + p.price, 0) / total).toLocaleString('fr-FR', { maximumFractionDigits: 0 })
    : 0;

  const stats = [
    {
      icon: <LayersIcon size={20} />,
      value: total,
      label: 'Total',
      description: 'Produits'
    },
    {
      icon: <CheckCircleIcon size={20} />,
      value: inStock,
      label: 'En stock',
      description: 'Disponibles'
    },
    {
      icon: <AlertCircleIcon size={20} />,
      value: outOfStock,
      label: 'Rupture',
      description: 'Non disponibles'
    },
    {
      icon: <DollarSignIcon size={20} />,
      value: avgPrice,
      label: 'Prix moyen',
      description: 'FCFA'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
      marginBottom: '32px'
    }}>
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{
            background: 'var(--color-white)',
            border: '1px solid var(--color-gray-light)',
            borderRadius: 'var(--border-radius)',
            padding: '24px',
            transition: 'var(--transition)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-primary)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-gray-light)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.85rem',
            fontWeight: '500',
            color: 'var(--color-gray)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '8px'
          }}>
            <span style={{ color: 'var(--color-primary)' }}>{stat.icon}</span>
            <span>{stat.label}</span>
          </div>
          <div style={{
            fontSize: '2rem',
            fontWeight: '600',
            color: 'var(--color-black)',
            marginBottom: '4px',
            letterSpacing: '-0.5px'
          }}>
            {stat.value}
          </div>
          <div style={{
            fontSize: '0.85rem',
            color: 'var(--color-gray)'
          }}>
            {stat.description}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Statistics;
