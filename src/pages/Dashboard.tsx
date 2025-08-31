/**
 * Main Dashboard page component
 * @author VB Entreprise
 */
import DashboardContent from '../components/Dashboard/DashboardContent';
import { metricsData, activityChartData, topPerformersData, channelsData } from '../data/mockData';

const Dashboard: React.FC = () => {
  return (
    <DashboardContent 
      metrics={metricsData}
      activityData={activityChartData}
      topPerformers={topPerformersData}
      channels={channelsData}
    />
  );
};

export default Dashboard;