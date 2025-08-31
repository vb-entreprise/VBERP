/**
 * Sidebar component for the dashboard
 * @author VB Entreprise
 */
import { MenuItem } from '../../types';
import { LogOut, User, Settings, ChevronDown } from 'lucide-react';
import { Logo } from '../UI/Logo';
import { SidebarLink } from './SidebarLink';
import { ThemeToggle } from '../UI/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

interface SidebarProps {
  menuItems: MenuItem[];
  activePath: string;
}

const Sidebar: React.FC<SidebarProps> = ({ menuItems, activePath }) => {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="w-full md:w-[260px] bg-neutral-50 border-b md:border-b-0 md:border-r border-neutral-200 flex flex-col">
      {/* Logo and Theme Toggle */}
      <div className="p-4 md:p-6 flex justify-between items-center">
        <Logo />
        <ThemeToggle />
      </div>

      {/* User Profile */}
      <div className="px-4 md:px-6 mb-4">
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-full flex items-center justify-between p-3 bg-white rounded-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
          >
            <div className="flex items-center">
              <img
                src={user?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'}
                alt={`${user?.firstName} ${user?.lastName}`}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="ml-3 text-left">
                <p className="text-sm font-medium text-gray-900">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500">{user?.role.name}</p>
              </div>
            </div>
            <ChevronDown 
              size={16} 
              className={`text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} 
            />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg border border-neutral-200 shadow-lg z-50">
              <div className="p-2">
                <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                  <User size={16} className="mr-3" />
                  Profile
                </button>
                <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                  <Settings size={16} className="mr-3" />
                  Settings
                </button>
                <hr className="my-2" />
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
                >
                  <LogOut size={16} className="mr-3" />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-2 md:mt-6 flex-1 overflow-y-auto">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id}>
              <SidebarLink 
                item={item} 
                isActive={item.path === activePath} 
              />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;