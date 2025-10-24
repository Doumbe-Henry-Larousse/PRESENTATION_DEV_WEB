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
      icon: <LayersIcon size={22} />,
      value: total,
      label: 'Total Produits'
    },
    {
      icon: <CheckCircleIcon size={22} />,
      value: inStock,
      label: 'En Stock'
    },
    {
      icon: <AlertCircleIcon size={22} />,
      value: outOfStock,
      label: 'Rupture'
    },
    {
      icon: <DollarSignIcon size={22} />,
      value: `${avgPrice} FCFA`,
      label: 'Prix Moyen'
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-header">
            <div className="stat-icon">
              {stat.icon}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
          <div className="stat-value">{stat.value}</div>
        </div>
      ))}
    </div>
  );
};

export default Statistics;
