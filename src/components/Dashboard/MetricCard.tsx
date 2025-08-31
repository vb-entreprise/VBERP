/**
 * MetricCard component for displaying key metrics
 * @author VB Entreprise
 */
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Metric } from '../../types';

interface MetricCardProps {
  metric: Metric;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const isTrendingUp = metric.trend > 0;

  return (
    <div className="card metric-card">
      <div className="flex items-center mb-2">
        <span className="metric-label">{metric.label}</span>
        <div className={`ml-auto flex items-center text-xs font-medium ${
          isTrendingUp ? 'text-green-500' : 'text-red-500'
        }`}>
          {isTrendingUp ? (
            <TrendingUp size={14} className="mr-1" />
          ) : (
            <TrendingDown size={14} className="mr-1" />
          )}
          <span>{Math.abs(metric.trend)}%</span>
        </div>
      </div>
      <div className="metric-value">{metric.value}</div>
    </div>
  );
};

export default MetricCard;