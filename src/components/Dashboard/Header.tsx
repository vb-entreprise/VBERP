/**
 * Header component for the dashboard
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Bell, Settings, ChevronDown, Check } from 'lucide-react';
import { User } from '../../types';
import { useNotifications } from '../../context/NotificationContext';
import NotificationPanel from './NotificationPanel';

const Header: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { unreadCount } = useNotifications();
  const user = {
    name: 'Robert Grant',
    role: 'Marketing Director',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
  };

  return (
    <header className="mb-6 md:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <h1 className="text-2xl md:text-3xl font-bold text-neutral-800">Dashboard</h1>
      
      <div className="flex items-center gap-4">
        <button 
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 relative"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <Bell size={20} className="text-neutral-700" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center text-[10px] font-medium text-white">
              {unreadCount}
            </span>
          )}
        </button>
        
        {showNotifications && (
          <div className="absolute right-0 top-12 w-[calc(100vw-2rem)] sm:w-80 z-50">
            <NotificationPanel onClose={() => setShowNotifications(false)} />
          </div>
        )}

        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100">
          <Settings size={24} className="text-neutral-700" />
        </button>
        
        <div className="flex items-center gap-3 pl-2">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-100">
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <h2 className="text-sm font-semibold text-neutral-800">{user.name}</h2>
            <p className="text-xs text-neutral-500">{user.role}</p>
          </div>
          <ChevronDown size={16} className="text-neutral-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;