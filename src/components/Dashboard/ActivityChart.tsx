/**
 * Activity Chart component using Chart.js
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData } from '../../types';
import { ChevronDown } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

interface ActivityChartProps {
  data: ChartData;
}

const ActivityChart: React.FC<ActivityChartProps> = ({ data }) => {
  const [dateRange, setDateRange] = useState('01-07 May');
  
  // Get the last value from the chart data
  const lastValue = data.datasets[0].data[data.datasets[0].data.length - 1];
  
  // Options for the chart
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'white',
        titleColor: '#333',
        bodyColor: '#666',
        borderColor: '#ddd',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: {
      y: {
        display: true,
        grid: {
          display: true,
          drawBorder: false,
          color: '#f3f3f3',
        },
        ticks: {
          display: true,
          padding: 10,
          color: '#999',
          font: {
            size: 11,
          },
        },
        min: 0,
      },
      x: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          display: true,
          color: '#999',
          font: {
            size: 11,
          },
        },
      },
    },
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        radius: 0,
        hitRadius: 10,
        hoverRadius: 5,
      },
    },
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-semibold">Activity</h3>
          <p className="text-xs text-neutral-500">Data updates every 3 hours</p>
        </div>
        <button className="px-3 py-1.5 text-sm flex items-center bg-white border border-neutral-200 rounded-full">
          {dateRange}
          <ChevronDown size={16} className="ml-2" />
        </button>
      </div>
      
      <div className="h-[200px]">
        <Line data={data} options={options as any} />
      </div>
      
      <div className="mt-3 flex items-center text-center">
        <div className="w-full">
          <div className="text-2xl font-semibold">{lastValue.toLocaleString()}</div>
          <div className="text-xs text-neutral-500">Views / hour</div>
        </div>
      </div>
    </div>
  );
};

export default ActivityChart;