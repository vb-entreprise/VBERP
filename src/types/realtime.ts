/**
 * Real-time features and WebSocket types
 * @author VB Entreprise
 */

export interface WebSocketMessage {
  id: string;
  type: string;
  payload: any;
  timestamp: Date;
  userId?: string;
  channel?: string;
}

export interface RealTimeEvent {
  id: string;
  type: 'notification' | 'data_update' | 'user_activity' | 'system_alert' | 'chat_message';
  data: any;
  timestamp: Date;
  source: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface LiveDataUpdate {
  entityType: string;
  entityId: string;
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
  userId: string;
}

export interface UserActivity {
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface SystemAlert {
  id: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  source: string;
  timestamp: Date;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: Date;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'system';
  timestamp: Date;
  edited?: boolean;
  editedAt?: Date;
  replyTo?: string;
  reactions?: MessageReaction[];
}

export interface MessageReaction {
  emoji: string;
  users: string[];
  count: number;
}

export interface ChatRoom {
  id: string;
  name: string;
  type: 'direct' | 'group' | 'channel';
  participants: string[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface OnlineUser {
  userId: string;
  userName: string;
  avatar?: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  lastSeen: Date;
  currentPage?: string;
}

export interface RealTimeConnection {
  id: string;
  status: 'connecting' | 'connected' | 'disconnected' | 'error';
  lastConnected?: Date;
  reconnectAttempts: number;
  subscriptions: string[];
}

export interface LiveMetric {
  id: string;
  name: string;
  value: number;
  previousValue?: number;
  change?: number;
  changePercent?: number;
  timestamp: Date;
  unit?: string;
  format?: 'number' | 'currency' | 'percentage';
}

export interface RealTimeContextType {
  connection: RealTimeConnection;
  isConnected: boolean;
  onlineUsers: OnlineUser[];
  recentActivity: UserActivity[];
  systemAlerts: SystemAlert[];
  liveMetrics: LiveMetric[];
  subscribe: (channel: string) => void;
  unsubscribe: (channel: string) => void;
  sendMessage: (message: WebSocketMessage) => void;
  acknowledgeAlert: (alertId: string) => void;
} 