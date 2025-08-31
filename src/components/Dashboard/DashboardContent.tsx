/**
 * Main dashboard content component
 * @author VB Entreprise
 */
import React from 'react';
import Header from './Header';
import MetricCard from './MetricCard';
import ActivityChart from './ActivityChart';
import TopPerformers from './TopPerformers';
import UpgradeCard from './UpgradeCard';
import ChannelsOverview from './ChannelsOverview';
import { Metric, ChartData, TopPerformer, Channel } from '../../types';

interface DashboardContentProps {
  metrics: Metric[];
  activityData: ChartData;
  topPerformers: TopPerformer[];
  channels: Channel[];
}

const DashboardContent: React.FC<DashboardContentProps> = ({
  metrics,
  activityData,
  topPerformers,
  channels,
}) => {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
      <Header />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <ActivityChart data={activityData} />
        </div>
        <div className="flex flex-col gap-4 md:gap-6">
          <UpgradeCard />
          <TopPerformers performers={topPerformers} />
        </div>
      </div>
      
      <ChannelsOverview channels={channels} />
    </div>
  );
};

export default DashboardContent;