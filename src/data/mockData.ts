/**
 * Mock data for the dashboard
 * @author VB Entreprise
 */
import { ChartData, Channel, MenuItem, Metric, TopPerformer, User } from '../types';

// Current user data
export const userData: User = {
  id: '1',
  name: 'Robert Grant',
  role: 'Marketing Director',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
};

// Key metrics
export const metricsData: Metric[] = [
  { 
    id: '1', 
    label: 'Total Unpaid Invoices', 
    value: '₹50,000.00',
    trend: 4.2,
  },
  { 
    id: '2', 
    label: 'Total Unpaid Bills', 
    value: '₹0.00', 
    trend: -1.5,
  },
  { 
    id: '3', 
    label: 'Cash as on 01/04/2025', 
    value: '₹21,935.99', 
    trend: 7.8,
  },
];

// Activity chart data
export const activityChartData: ChartData = {
  labels: ['01', '02', '03', '04', '05', '06', '07'],
  datasets: [
    {
      label: 'Views',
      data: [12000, 19000, 15000, 28000, 24000, 33000, 32210],
      borderColor: '#F5A524',
      backgroundColor: 'rgba(245, 165, 36, 0.2)',
      tension: 0.4,
    },
  ],
};

// Top performers data
export const topPerformersData: TopPerformer[] = [
  {
    id: '1',
    name: 'Valy Antonova',
    username: '@valyantonova',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    performance: '39%',
  },
  {
    id: '2',
    name: 'Mark Noll',
    username: '@marknoll',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600',
    performance: '18%',
  },
  {
    id: '3',
    name: 'Nenci Villy',
    username: '@nencivilly',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=600',
    performance: '25%',
  },
];

// Channel data
export const channelsData: Channel[] = [
  {
    id: '1',
    name: 'Dribbble',
    username: '@grantart',
    icon: 'dribbble',
    growth: '+2',
    trend: 2,
  },
  {
    id: '2',
    name: 'Bahance',
    username: '@grantart',
    icon: 'layout',
    growth: '-7',
    trend: -7,
  },
  {
    id: '3',
    name: 'Instagram',
    username: '@robertgrant',
    icon: 'instagram',
    growth: '+4',
    trend: 4,
  },
  {
    id: '4',
    name: 'Pinterest',
    username: '@robertgrant',
    icon: 'pin',
    growth: '+2',
    trend: 2,
  },
];

// Sidebar menu items
export const menuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Overview',
    icon: 'home',
    path: '/',
  },
  {
    id: '2',
    label: 'IT Services',
    icon: 'server',
    path: '/it-services',
    children: [
      {
        id: '2-1',
        label: 'Projects',
        path: '/it-services/projects',
      },
      {
        id: '2-2',
        label: 'Service Tickets',
        path: '/it-services/tickets',
      },
      {
        id: '2-3',
        label: 'Infrastructure',
        path: '/it-services/infrastructure',
      },
      {
        id: '2-4',
        label: 'Maintenance',
        path: '/it-services/maintenance',
      },
    ],
  },
  {
    id: '3',
    label: 'Digital Marketing',
    icon: 'trending-up',
    path: '/marketing',
    children: [
      {
        id: '3-1',
        label: 'Campaigns',
        path: '/marketing/campaigns',
      },
      {
        id: '3-2',
        label: 'SEO Performance',
        path: '/marketing/seo',
      },
      {
        id: '3-3',
        label: 'Social Media',
        path: '/marketing/social',
      },
      {
        id: '3-4',
        label: 'Content Calendar',
        path: '/marketing/content',
      },
      {
        id: '3-5',
        label: 'PPC Management',
        path: '/marketing/ppc',
      },
      {
        id: '3-6',
        label: 'Reports',
        path: '/marketing/reports',
      },
    ],
  },
  {
    id: '4',
    label: 'Customers',
    icon: 'users',
    path: '/customers',
    children: [
      {
        id: '2-1',
        label: 'Clients',
        path: '/customers/clients',
      },
      {
        id: '2-2',
        label: 'Client Users',
        path: '/customers/client-users',
      },
    ],
  },
  {
    id: '5',
    label: 'Team',
    icon: 'users-2',
    path: '/team',
    children: [
      {
        id: '5-1',
        label: 'Directory',
        path: '/team/directory',
      },
      {
        id: '5-2',
        label: 'Tasks',
        path: '/team/tasks',
      },
      {
        id: '5-3',
        label: 'Performance',
        path: '/team/performance',
      },
      {
        id: '5-4',
        label: 'Skills Matrix',
        path: '/team/skills',
      },
      {
        id: '5-5',
        label: 'Leave Management',
        path: '/team/leave',
      },
    ],
  },
  {
    id: '6',
    label: 'Finance',
    icon: 'dollar-sign',
    path: '/finance',
    children: [
      {
        id: '6-1',
        label: 'Invoices',
        path: '/sales/invoices',
      },
      {
        id: '6-2',
        label: 'Payments',
        path: '/sales/payments',
      },
      {
        id: '6-3',
        label: 'Estimates',
        path: '/sales/estimates',
      },
      {
        id: '6-4',
        label: 'Subscriptions',
        path: '/sales/subscriptions',
      },
      {
        id: '6-5',
        label: 'Budget',
        path: '/finance/budget',
      },
      {
        id: '6-6',
        label: 'Reports',
        path: '/finance/reports',
      },
    ],
  },
  {
    id: '7',
    label: 'Resources',
    icon: 'book-open',
    path: '/resources',
    children: [
      {
        id: '7-1',
        label: 'Documentation',
        path: '/resources/docs',
      },
      {
        id: '7-2',
        label: 'Templates',
        path: '/resources/templates',
      },
      {
        id: '7-3',
        label: 'Brand Assets',
        path: '/resources/brand',
      },
      {
        id: '7-4',
        label: 'Training',
        path: '/resources/training',
      },
      {
        id: '7-5',
        label: 'Procedures',
        path: '/resources/procedures',
      },
    ],
  },
  {
    id: '8',
    label: 'Settings',
    icon: 'settings',
    path: '/settings',
    children: [
      {
        id: '8-1',
        label: 'Permissions',
        path: '/settings/permissions',
      },
      {
        id: '8-2',
        label: 'System',
        path: '/settings/system',
      },
      {
        id: '8-3',
        label: 'Notifications',
        path: '/settings/notifications',
      },
      {
        id: '8-4',
        label: 'Integrations',
        path: '/settings/integrations',
      },
      {
        id: '8-5',
        label: 'Security',
        path: '/settings/security',
      },
    ],
  },
];