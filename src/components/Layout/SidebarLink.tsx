/**
 * Sidebar navigation link component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { MenuItem } from '../../types';
import { Icon } from '../UI/Icon';
import { clsx } from 'clsx';

interface SidebarLinkProps {
  item: MenuItem;
  isActive: boolean;
  level?: number;
}

export const SidebarLink: React.FC<SidebarLinkProps> = ({ 
  item, 
  isActive,
  level = 0 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  
  // Check if this item or any of its children are active
  const isItemActive = isActive || location.pathname === item.path || 
    (hasChildren && item.children?.some(child => location.pathname === child.path));

  const handleClick = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <>
      <Link 
        to={item.path} 
        onClick={handleClick}
        className={clsx(
          'sidebar-link relative',
          { 'active': isItemActive },
          { 'pl-8': level > 0 }
        )}
      >
        {item.icon && <Icon name={item.icon} size={18} className="mr-3" />}
        <span className={clsx({ 'text-primary-400': hasChildren && isExpanded })}>
          {item.label}
        </span>
        
        {hasChildren && (
          <ChevronDown 
            size={16} 
            className={clsx(
              'ml-auto transition-transform duration-200',
              { 'rotate-180': isExpanded }
            )} 
          />
        )}
      </Link>
      
      {hasChildren && isExpanded && (
        <div className="pl-4">
          {item.children?.map((child) => (
            <SidebarLink
              key={child.id}
              item={{ ...child, icon: '' }}
              isActive={location.pathname === child.path}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </>
  );
};