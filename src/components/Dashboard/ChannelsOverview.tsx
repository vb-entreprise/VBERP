/**
 * ChannelsOverview component for displaying social media channels
 * @author VB Entreprise
 */
import { ArrowRight } from 'lucide-react';
import { Channel } from '../../types';
import { Icon } from '../UI/Icon';

interface ChannelsOverviewProps {
  channels: Channel[];
}

const ChannelsOverview: React.FC<ChannelsOverviewProps> = ({ channels }) => {
  // Function to get background color based on channel name
  const getChannelBgColor = (name: string): string => {
    const colorMap: Record<string, string> = {
      'Dribbble': 'bg-pink-500',
      'Bahance': 'bg-blue-500',
      'Instagram': 'bg-orange-400',
      'Pinterest': 'bg-red-500',
    };
    
    return colorMap[name] || 'bg-gray-500';
  };
  
  return (
    <div className="mt-8">
      <div className="bg-secondary-50 rounded-3xl p-6 pb-0">
        <h3 className="text-xl font-semibold mb-4">Channels</h3>
        <p className="text-sm text-neutral-600 mb-4">
          Your channels statistics for <span className="font-medium">1 week</span> period.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {channels.map((channel) => (
            <div key={channel.id} className="bg-white rounded-2xl p-5 transition-transform hover:translate-y-[-4px] duration-300">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full ${getChannelBgColor(channel.name)} flex items-center justify-center mb-3`}>
                  <Icon name={channel.icon} size={22} className="text-white" />
                </div>
                <h4 className="font-medium text-center">{channel.name}</h4>
                <p className="text-xs text-neutral-500 mb-3">{channel.username}</p>
                <div className={`text-xl font-semibold ${channel.trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {channel.growth}%
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="relative">
          <button className="absolute right-0 bottom-5 bg-secondary-400 text-white rounded-l-full rounded-tr-full px-5 py-3 flex items-center group">
            <span className="font-medium">Full Stats</span>
            <div className="bg-white rounded-full ml-3 w-8 h-8 flex items-center justify-center">
              <ArrowRight size={16} className="text-secondary-400 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChannelsOverview;