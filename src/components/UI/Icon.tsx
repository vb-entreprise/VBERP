/**
 * Icon component that maps string names to Lucide icons
 * @author VB Entreprise
 */
import * as LucideIcons from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, className = '' }) => {
  // Map icon names to Lucide icons
  const iconMap: Record<string, keyof typeof LucideIcons> = {
    'home': 'Home',
    'users': 'Users',
    'users-2': 'Users2',
    'folder': 'Folder',
    'list': 'List',
    'phone': 'Phone',
    'shopping-cart': 'ShoppingCart',
    'file-text': 'FileText',
    'file-contract': 'FileText',
    'headphones': 'Headphones',
    'bar-chart': 'BarChart',
    'bar-chart-2': 'BarChart2',
    'settings': 'Settings',
    'bell': 'Bell',
    'chevron-right': 'ChevronRight',
    'chevron-down': 'ChevronDown',
    'log-out': 'LogOut'
  };

  const IconComponent = LucideIcons[iconMap[name] || 'Circle'];
  
  return <IconComponent size={size} className={className} />;
};