/**
 * Overview/Dashboard page component
 * @author VB Entreprise
 */
import React from 'react';
import DashboardContent from '../components/Dashboard/DashboardContent';
import { metricsData, activityChartData, topPerformersData, channelsData } from '../data/mockData';

const Overview: React.FC = () => {
  return (
    <DashboardContent 
      metrics={metricsData}
      activityData={activityChartData}
      topPerformers={topPerformersData}
      channels={channelsData}
    />
  );
};

export default Overview;