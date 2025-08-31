/**
 * TopPerformers component for displaying top performing profiles
 * @author VB Entreprise
 */
import { ChevronRight } from 'lucide-react';
import { TopPerformer } from '../../types';

interface TopPerformersProps {
  performers: TopPerformer[];
}

const TopPerformers: React.FC<TopPerformersProps> = ({ performers }) => {
  return (
    <div className="card h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Top performers</h3>
      </div>
      
      <div className="space-y-4">
        {performers.map((performer) => (
          <div key={performer.id} className="flex items-center">
            <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
              <img 
                src={performer.avatar} 
                alt={performer.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-medium">{performer.name}</h4>
              <p className="text-xs text-neutral-500">{performer.username}</p>
            </div>
            <div className="ml-auto font-semibold">{performer.performance}</div>
          </div>
        ))}
      </div>
      
      <div className="mt-6">
        <button className="flex items-center text-sm text-secondary-600 hover:text-secondary-700 transition-colors">
          <span>View More</span>
          <ChevronRight size={16} className="ml-1" />
        </button>
      </div>
    </div>
  );
};

export default TopPerformers;