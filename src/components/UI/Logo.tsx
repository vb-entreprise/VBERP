/**
 * Logo component 
 * @author VB Entreprise
 */
import { BarChart2 } from 'lucide-react';

export const Logo = () => {
  return (
    <div className="flex items-center">
      <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg mr-2">
        <BarChart2 size={16} className="text-white" />
      </div>
      <span className="text-xl font-bold text-neutral-800">Crowz</span>
    </div>
  );
};