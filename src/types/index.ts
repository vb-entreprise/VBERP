/**
 * Type definitions for the dashboard application
 * @author VB Entreprise
 */

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Metric {
  id: string;
  label: string;
  value: string;
  trend: number;
  icon?: string;
}

export interface TopPerformer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  performance: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    tension: number;
  }[];
}

export interface Channel {
  id: string;
  name: string;
  username: string;
  icon: string;
  growth: string;
  trend: number;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: Omit<MenuItem, 'icon' | 'children'>[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface Client {
  id: string;
  companyName: string;
  ownerFirstName: string;
  ownerLastName: string;
  email: string;
  phone: string;
  address: string;
  status: 'active' | 'inactive';
  category: 'enterprise' | 'small-business' | 'startup' | 'individual';
  projects: number;
  totalBilled: string;
  avatar: string;
}

export interface ClientUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  clientId: string;
  companyName: string;
  avatar: string;
  lastLogin?: Date;
}

export interface Project {
  id: string;
  title: string;
  client: Client;
  startDate: string;
  endDate: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'on-hold';
  priority: 'low' | 'medium' | 'high';
  budget: string;
  tags: string[];
  type: 'web-development' | 'mobile-app' | 'ui-ux' | 'maintenance' | 'consulting';
  technologies: string[];
  teamSize: number;
  repositoryUrl?: string;
  environments: {
    development?: string;
    staging?: string;
    production?: string;
  };
  milestones: {
    id: string;
    title: string;
    dueDate: string;
    status: 'pending' | 'completed';
  }[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  projectTitle: string;
  assignedTo: {
    id: string;
    name: string;
    avatar: string;
  };
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  tags: string[];
  attachments: number;
  comments: number;
  checklist: {
    completed: number;
    total: number;
  };
}

export interface TaskFormData {
  title: string;
  description: string;
  projectId: string;
  assignedTo: string;
  status: Task['status'];
  priority: Task['priority'];
  dueDate: string;
  tags: string[];
  checklist: {
    items: { id: string; text: string; completed: boolean; }[];
  };
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: 'website' | 'referral' | 'social' | 'email' | 'other';
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
  assignedTo: {
    id: string;
    name: string;
    avatar: string;
  };
  value: string;
  lastContact: string;
  notes: string;
  tags: string[];
}

export interface LeadFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  source: Lead['source'];
  status: Lead['status'];
  assignedTo: string;
  value: string;
  notes: string;
  tags: string[];
}

export interface ProjectFormData {
  title: string;
  clientId: string;
  type: 'web-development' | 'mobile-app' | 'ui-ux' | 'maintenance' | 'consulting';
  technologies: string[];
  startDate: string;
  deadline: string;
  description: string;
  descriptionEnabled: boolean;
  categoryEnabled: boolean;
  progressEnabled: boolean;
  projectBillingEnabled: boolean;
  clientPermissionsEnabled: boolean;
  category: string;
  assigned: string[];
  manager: string;
  progress: number;
  setProgressManually: boolean;
  repositoryUrl: string;
  environments: {
    development: string;
    staging: string;
    production: string;
  };
  billing: {
    amount: string;
    type: string;
    estimatedHours: number;
    estimatedCosts: number;
  };
  permissions: {
    taskCollaboration: boolean;
    viewTasks: boolean;
    tasksParticipation: boolean;
    createTasks: boolean;
    viewTimeSheets: boolean;
    viewExpenses: boolean;
  };
  milestones: {
    title: string;
    dueDate: string;
  }[];
}

export interface Invoice {
  id: string;
  number: string;
  client: Client;
  amount: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  issueDate: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Payment {
  id: string;
  invoice: Invoice;
  amount: string;
  date: string;
  method: 'bank_transfer' | 'credit_card' | 'cash' | 'upi';
  status: 'pending' | 'completed' | 'failed';
  reference: string;
}

export interface Estimate {
  id: string;
  number: string;
  client: Client;
  amount: string;
  status: 'draft' | 'sent' | 'accepted' | 'declined' | 'expired';
  validUntil: string;
  issueDate: string;
  items: EstimateItem[];
}

export interface EstimateItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Subscription {
  id: string;
  client: Client;
  plan: string;
  amount: string;
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate: string;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  nextBilling: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  status: 'active' | 'inactive';
  tax: number;
  sku: string;
}

export interface Expense {
  id: string;
  category: string;
  amount: string;
  date: string;
  vendor: string;
  status: 'pending' | 'approved' | 'rejected';
  receipt?: string;
  notes: string;
  project?: Project;
}

export interface InfrastructureServer {
  id: string;
  name: string;
  type: 'application' | 'database' | 'web' | 'cache' | 'storage';
  status: 'healthy' | 'warning' | 'critical';
  uptime: string;
  cpu: number;
  memory: number;
  disk: number;
  ip: string;
  location: string;
  environment: 'production' | 'staging' | 'development';
  os: string;
  lastMaintenance: string;
  nextMaintenance: string;
  notes: string;
}

export interface InfrastructureFormData {
  name: string;
  type: InfrastructureServer['type'];
  ip: string;
  location: string;
  environment: InfrastructureServer['environment'];
  os: string;
  notes: string;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  serverId: string;
  serverName: string;
  type: 'scheduled' | 'emergency' | 'preventive' | 'upgrade';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: {
    id: string;
    name: string;
    avatar: string;
  };
  scheduledDate: string;
  completedDate?: string;
  duration: number; // in minutes
  downtime: boolean;
  checklist: {
    items: { id: string; text: string; completed: boolean; }[];
  };
  notes: string;
}

export interface MaintenanceFormData {
  title: string;
  description: string;
  serverId: string;
  type: MaintenanceTask['type'];
  priority: MaintenanceTask['priority'];
  scheduledDate: string;
  duration: number;
  downtime: boolean;
  assignedTo: string;
  checklist: {
    items: { id: string; text: string; completed: boolean; }[];
  };
  notes: string;
}

export interface ServiceTicket {
  id: string;
  title: string;
  description: string;
  client: Client;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  assignedTo: {
    id: string;
    name: string;
    avatar: string;
  };
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  client: Client;
  type: 'social-media' | 'seo' | 'ppc' | 'email' | 'content';
  status: 'draft' | 'active' | 'paused' | 'completed';
  startDate: string;
  endDate: string;
  budget: string;
  performance: {
    reach: number;
    engagement: number;
    conversions: number;
    roi: string;
  };
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive';
  avatar: string;
  skills: string[];
  projects: Project[];
  performance: {
    rating: number;
    completedTasks: number;
    onTimeDelivery: number;
  };
}

export interface SystemMetrics {
  id: string;
  label: string;
  value: string | number;
  trend: number;
  type: 'revenue' | 'projects' | 'tickets' | 'utilization';
  chart?: ChartData;
  amount: string;
  date: string;
  vendor: string;
  status: 'pending' | 'approved' | 'rejected';
  receipt?: string;
  notes: string;
  project?: Project;
}