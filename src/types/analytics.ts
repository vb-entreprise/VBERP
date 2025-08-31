/**
 * Analytics and reporting types
 * @author VB Entreprise
 */

export interface AnalyticsMetric {
  id: string;
  name: string;
  value: number;
  previousValue?: number;
  change?: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  format: 'number' | 'currency' | 'percentage' | 'duration';
  icon?: string;
  color?: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  metadata?: Record<string, any>;
}

export interface TimeSeriesData {
  timestamp: Date;
  value: number;
  category?: string;
}

export interface AdvancedChartData {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'scatter' | 'heatmap' | 'funnel' | 'gauge';
  data: ChartDataPoint[] | TimeSeriesData[];
  options?: {
    showLegend?: boolean;
    showGrid?: boolean;
    showTooltips?: boolean;
    responsive?: boolean;
    animation?: boolean;
    colors?: string[];
    height?: number;
  };
  filters?: AnalyticsFilter[];
}

export interface AnalyticsFilter {
  id: string;
  name: string;
  type: 'date' | 'select' | 'multiselect' | 'range' | 'text';
  options?: { label: string; value: string }[];
  value?: any;
  required?: boolean;
}

export interface AnalyticsDashboard {
  id: string;
  name: string;
  description?: string;
  widgets: AnalyticsWidget[];
  layout: DashboardLayout;
  filters: AnalyticsFilter[];
  refreshInterval?: number; // in seconds
  isPublic?: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AnalyticsWidget {
  id: string;
  title: string;
  type: 'metric' | 'chart' | 'table' | 'text' | 'image';
  position: { x: number; y: number; width: number; height: number };
  data: AnalyticsMetric | AdvancedChartData | TableData | any;
  refreshInterval?: number;
  drillDownEnabled?: boolean;
}

export interface DashboardLayout {
  columns: number;
  rows: number;
  gap: number;
  responsive: boolean;
}

export interface TableData {
  headers: string[];
  rows: (string | number)[][];
  sortable?: boolean;
  searchable?: boolean;
  pagination?: {
    enabled: boolean;
    pageSize: number;
  };
}

export interface ReportTemplate {
  id: string;
  name: string;
  description?: string;
  type: 'scheduled' | 'on-demand';
  format: 'pdf' | 'excel' | 'csv' | 'json';
  sections: ReportSection[];
  schedule?: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
    time: string;
    recipients: string[];
  };
  filters: AnalyticsFilter[];
}

export interface ReportSection {
  id: string;
  title: string;
  type: 'chart' | 'table' | 'metrics' | 'text';
  content: any;
  pageBreak?: boolean;
}

export interface AnalyticsQuery {
  metrics: string[];
  dimensions: string[];
  filters: Record<string, any>;
  dateRange: {
    start: Date;
    end: Date;
  };
  groupBy?: string[];
  orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  limit?: number;
}

export interface KPI {
  id: string;
  name: string;
  description?: string;
  target: number;
  current: number;
  unit: string;
  category: string;
  trend: 'up' | 'down' | 'stable';
  status: 'good' | 'warning' | 'critical';
  lastUpdated: Date;
} 