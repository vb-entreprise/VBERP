/**
 * KPI Card component for displaying key performance indicators
 * @author VB Entreprise
 */
import React from 'react';
import { TrendingUp, TrendingDown, Minus, Target, AlertTriangle, CheckCircle } from 'lucide-react';
import { KPI } from '../../types/analytics';

interface KPICardProps {
  kpi: KPI;
  className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ kpi, className = '' }) => {
  const {
    name,
    description,
    current,
    target,
    unit,
    trend,
    status,
    lastUpdated,
  } = kpi;

  const percentage = target > 0 ? (current / target) * 100 : 0;
  const isOnTarget = percentage >= 90;
  const isWarning = percentage >= 70 && percentage < 90;
  const isCritical = percentage < 70;

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      case 'stable':
        return <Minus className="w-4 h-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800';
      case 'critical':
        return 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800';
      default:
        return 'border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700';
    }
  };

  const formatValue = (value: number) => {
    if (unit === '%') {
      return `${value.toFixed(1)}%`;
    }
    if (unit === '$') {
      return `$${value.toLocaleString()}`;
    }
    return `${value.toLocaleString()} ${unit}`;
  };

  return (
    <div className={`rounded-lg border-2 p-6 transition-all hover:shadow-md ${getStatusColor()} ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">{name}</h3>
        </div>
        {getStatusIcon()}
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      )}

      {/* Current Value */}
      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatValue(current)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Current
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
            {formatValue(target)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Target
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {percentage.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isOnTarget
                ? 'bg-green-500'
                : isWarning
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-1">
          {getTrendIcon()}
          <span className="text-gray-600 dark:text-gray-400">
            {trend === 'up' ? 'Trending up' : trend === 'down' ? 'Trending down' : 'Stable'}
          </span>
        </div>
        <span className="text-gray-500 dark:text-gray-400">
          Updated {new Date(lastUpdated).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}; 