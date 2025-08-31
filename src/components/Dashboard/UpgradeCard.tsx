/**
 * UpgradeCard component for promoting premium features
 * @author VB Entreprise
 */
import React from 'react';

const UpgradeCard: React.FC = () => {
  return (
    <div className="bg-neutral-50 rounded-2xl p-4 relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-primary-600">
          Upgrade <span className="font-normal">Your</span>
        </h3>
        <h3 className="text-xl font-bold mb-2">Crowd</h3>
        <p className="text-sm text-neutral-600 mb-2">Pro plan for better results</p>
        
        <button className="bg-primary-500 text-white rounded-full py-1 px-4 text-sm font-medium hover:bg-primary-600 transition-colors">
          NOW
        </button>
      </div>
      
      {/* Decorative circles */}
      <div className="absolute top-2 right-2 w-36 h-36 pointer-events-none">
        <div className="absolute w-32 h-32 border-8 border-secondary-300 rounded-full top-0 right-0 opacity-60"></div>
        <div className="absolute w-28 h-28 border-8 border-primary-300 rounded-full top-10 right-8 opacity-60"></div>
        <div className="absolute w-24 h-24 border-8 border-accent-300 rounded-full top-4 right-16 opacity-60"></div>
      </div>
    </div>
  );
};

export default UpgradeCard;