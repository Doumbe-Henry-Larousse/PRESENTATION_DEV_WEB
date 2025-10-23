const Statistics = ({ products }) => {
  const total = products.length;
  const inStock = products.filter(p => p.inStock).length;
  const outOfStock = total - inStock;
  const avgPrice = total > 0
    ? (products.reduce((sum, p) => sum + p.price, 0) / total).toFixed(2)
    : 0;

  const stats = [
    {
      value: total,
      label: 'Total Produits',
      color: '#667eea'
    },
    {
      value: inStock,
      label: 'En Stock',
      color: '#10b981'
    },
    {
      value: outOfStock,
      label: 'Rupture',
      color: '#ef4444'
    },
    {
      value: `${avgPrice} FCFA`,
      label: 'Prix Moyen',
      color: '#f59e0b'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    }}>
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{
            background: stat.color,
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '5px' }}>
            {stat.value}
          </div>
          <div style={{ opacity: 0.9 }}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Statistics;
