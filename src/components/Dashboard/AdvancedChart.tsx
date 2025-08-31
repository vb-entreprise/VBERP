/**
 * Advanced Chart component supporting multiple chart types
 * @author VB Entreprise
 */
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import { AdvancedChartData } from '../../types/analytics';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface AdvancedChartProps {
  chartData: AdvancedChartData;
  className?: string;
}

export const AdvancedChart: React.FC<AdvancedChartProps> = ({ chartData, className = '' }) => {
  const { type, data, options = {}, title } = chartData;

  // Convert our data format to Chart.js format
  const formatDataForChartJS = () => {
    if (Array.isArray(data) && data.length > 0) {
      // Check if it's ChartDataPoint[] or TimeSeriesData[]
      const firstItem = data[0];
      
      if ('timestamp' in firstItem) {
        // TimeSeriesData format
        const timeSeriesData = data as any[];
        return {
          labels: timeSeriesData.map(item => 
            new Date(item.timestamp).toLocaleDateString()
          ),
          datasets: [{
            label: title,
            data: timeSeriesData.map(item => item.value),
            borderColor: options.colors?.[0] || '#3B82F6',
            backgroundColor: type === 'area' 
              ? (options.colors?.[0] || '#3B82F6') + '20'
              : options.colors?.[0] || '#3B82F6',
            fill: type === 'area',
            tension: 0.4,
          }]
        };
      } else {
        // ChartDataPoint format
        const chartPoints = data as any[];
        return {
          labels: chartPoints.map(item => item.label),
          datasets: [{
            label: title,
            data: chartPoints.map(item => item.value),
            backgroundColor: chartPoints.map((item, index) => 
              item.color || options.colors?.[index] || `hsl(${index * 45}, 70%, 60%)`
            ),
            borderColor: chartPoints.map((item, index) => 
              item.color || options.colors?.[index] || `hsl(${index * 45}, 70%, 50%)`
            ),
            borderWidth: 1,
          }]
        };
      }
    }
    
    return { labels: [], datasets: [] };
  };

  const chartOptions = {
    responsive: options.responsive !== false,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: options.showLegend !== false,
        position: 'top' as const,
      },
      tooltip: {
        enabled: options.showTooltips !== false,
      },
    },
    scales: type === 'pie' || type === 'doughnut' ? undefined : {
      x: {
        grid: {
          display: options.showGrid !== false,
        },
      },
      y: {
        grid: {
          display: options.showGrid !== false,
        },
        beginAtZero: true,
      },
    },
    animation: {
      duration: options.animation !== false ? 1000 : 0,
    },
  };

  const formattedData = formatDataForChartJS();

  const renderChart = () => {
    const height = options.height || 300;
    
    switch (type) {
      case 'line':
      case 'area':
        return (
          <div style={{ height }}>
            <Line data={formattedData} options={chartOptions} />
          </div>
        );
      
      case 'bar':
        return (
          <div style={{ height }}>
            <Bar data={formattedData} options={chartOptions} />
          </div>
        );
      
      case 'pie':
        return (
          <div style={{ height }}>
            <Pie data={formattedData} options={chartOptions} />
          </div>
        );
      
      case 'doughnut':
        return (
          <div style={{ height }}>
            <Doughnut data={formattedData} options={chartOptions} />
          </div>
        );
      
      case 'gauge':
        return (
          <div style={{ height }} className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {formattedData.datasets[0]?.data[0] || 0}%
              </div>
              <div className="text-sm text-gray-500 mt-2">{title}</div>
            </div>
          </div>
        );
      
      case 'heatmap':
        return (
          <div style={{ height }} className="flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-lg">Heatmap visualization</div>
              <div className="text-sm">Coming soon...</div>
            </div>
          </div>
        );
      
      case 'funnel':
        return (
          <div style={{ height }} className="flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-lg">Funnel chart</div>
              <div className="text-sm">Coming soon...</div>
            </div>
          </div>
        );
      
      default:
        return (
          <div style={{ height }} className="flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-lg">Unsupported chart type: {type}</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      {renderChart()}
    </div>
  );
}; 
 