/**
 * Real-time context for managing WebSocket connections and live updates
 * @author VB Entreprise
 */
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  RealTimeContextType,
  RealTimeConnection,
  OnlineUser,
  UserActivity,
  SystemAlert,
  LiveMetric,
  WebSocketMessage,
  RealTimeEvent,
} from '../types/realtime';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';

const RealTimeContext = createContext<RealTimeContextType | undefined>(undefined);

export const RealTimeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { addNotification } = useNotifications();
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [connection, setConnection] = useState<RealTimeConnection>({
    id: '',
    status: 'disconnected',
    reconnectAttempts: 0,
    subscriptions: [],
  });

  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [recentActivity, setRecentActivity] = useState<UserActivity[]>([]);
  const [systemAlerts, setSystemAlerts] = useState<SystemAlert[]>([]);
  const [liveMetrics, setLiveMetrics] = useState<LiveMetric[]>([]);

  const isConnected = connection.status === 'connected';

  // Mock WebSocket URL - in production, this would be your actual WebSocket server
  const getWebSocketUrl = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    return `${protocol}//${host}/ws`;
  };

  const connect = useCallback(() => {
    if (!isAuthenticated || !user) return;

    try {
      setConnection(prev => ({ ...prev, status: 'connecting' }));

      // In a real implementation, you would connect to your WebSocket server
      // For demo purposes, we'll simulate a connection
      const mockConnect = () => {
        setConnection(prev => ({
          ...prev,
          id: `conn_${Date.now()}`,
          status: 'connected',
          lastConnected: new Date(),
          reconnectAttempts: 0,
        }));

        // Simulate receiving initial data
        setTimeout(() => {
          setOnlineUsers([
            {
              userId: '1',
              userName: 'Admin User',
              status: 'online',
              lastSeen: new Date(),
              currentPage: '/dashboard',
            },
            {
              userId: '2',
              userName: 'John Doe',
              status: 'away',
              lastSeen: new Date(Date.now() - 300000), // 5 minutes ago
            },
          ]);

          setRecentActivity([
            {
              userId: '2',
              userName: 'John Doe',
              action: 'Updated project',
              resource: 'Project Alpha',
              timestamp: new Date(Date.now() - 120000), // 2 minutes ago
            },
            {
              userId: '3',
              userName: 'Jane Smith',
              action: 'Created invoice',
              resource: 'INV-2024-001',
              timestamp: new Date(Date.now() - 300000), // 5 minutes ago
            },
          ]);

          setLiveMetrics([
            {
              id: 'revenue',
              name: 'Revenue',
              value: 125000,
              previousValue: 120000,
              change: 5000,
              changePercent: 4.17,
              timestamp: new Date(),
              unit: '$',
              format: 'currency',
            },
            {
              id: 'active_users',
              name: 'Active Users',
              value: 1247,
              previousValue: 1198,
              change: 49,
              changePercent: 4.09,
              timestamp: new Date(),
              format: 'number',
            },
          ]);
        }, 1000);

        // Simulate periodic updates
        const updateInterval = setInterval(() => {
          setLiveMetrics(prev => prev.map(metric => ({
            ...metric,
            previousValue: metric.value,
            value: metric.value + Math.floor(Math.random() * 100) - 50,
            timestamp: new Date(),
          })));
        }, 30000); // Update every 30 seconds

        return () => clearInterval(updateInterval);
      };

      // Simulate connection delay
      setTimeout(mockConnect, 1000);

    } catch (error) {
      console.error('WebSocket connection error:', error);
      setConnection(prev => ({ ...prev, status: 'error' }));
      scheduleReconnect();
    }
  }, [isAuthenticated, user]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
    }

    setConnection(prev => ({ ...prev, status: 'disconnected' }));
  }, []);

  const scheduleReconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) return;

    const delay = Math.min(1000 * Math.pow(2, connection.reconnectAttempts), 30000);
    
    reconnectTimeoutRef.current = setTimeout(() => {
      setConnection(prev => ({ ...prev, reconnectAttempts: prev.reconnectAttempts + 1 }));
      connect();
      reconnectTimeoutRef.current = null;
    }, delay);
  }, [connection.reconnectAttempts, connect]);

  const subscribe = useCallback((channel: string) => {
    setConnection(prev => ({
      ...prev,
      subscriptions: [...prev.subscriptions.filter(s => s !== channel), channel],
    }));

    // In a real implementation, send subscription message to server
    console.log(`Subscribed to channel: ${channel}`);
  }, []);

  const unsubscribe = useCallback((channel: string) => {
    setConnection(prev => ({
      ...prev,
      subscriptions: prev.subscriptions.filter(s => s !== channel),
    }));

    // In a real implementation, send unsubscription message to server
    console.log(`Unsubscribed from channel: ${channel}`);
  }, []);

  const sendMessage = useCallback((message: WebSocketMessage) => {
    if (!isConnected) {
      console.warn('Cannot send message: WebSocket not connected');
      return;
    }

    // In a real implementation, send message through WebSocket
    console.log('Sending message:', message);
  }, [isConnected]);

  const acknowledgeAlert = useCallback((alertId: string) => {
    setSystemAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId
          ? {
              ...alert,
              acknowledged: true,
              acknowledgedBy: user?.id || '',
              acknowledgedAt: new Date(),
            }
          : alert
      )
    );
  }, [user]);

  // Handle incoming real-time events
  const handleRealTimeEvent = useCallback((event: RealTimeEvent) => {
    switch (event.type) {
      case 'notification':
        addNotification(event.data);
        break;
      
      case 'user_activity':
        setRecentActivity(prev => [event.data, ...prev.slice(0, 9)]);
        break;
      
      case 'system_alert':
        setSystemAlerts(prev => [event.data, ...prev]);
        addNotification({
          title: event.data.title,
          message: event.data.message,
          type: event.data.level === 'critical' ? 'error' : event.data.level,
        });
        break;
      
      case 'data_update':
        // Handle live data updates
        console.log('Data update received:', event.data);
        break;
      
      default:
        console.log('Unknown real-time event:', event);
    }
  }, [addNotification]);

  // Connect when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      connect();
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [isAuthenticated, connect, disconnect]);

  // Simulate some real-time events for demo
  useEffect(() => {
    if (!isConnected) return;

    const simulateEvents = () => {
      // Simulate random system alerts
      if (Math.random() < 0.1) { // 10% chance
        const alert: SystemAlert = {
          id: `alert_${Date.now()}`,
          level: Math.random() < 0.3 ? 'warning' : 'info',
          title: 'System Update',
          message: 'A new system update is available.',
          source: 'System',
          timestamp: new Date(),
          acknowledged: false,
        };

        handleRealTimeEvent({
          id: `event_${Date.now()}`,
          type: 'system_alert',
          data: alert,
          timestamp: new Date(),
          source: 'system',
          priority: 'medium',
        });
      }
    };

    const interval = setInterval(simulateEvents, 60000); // Every minute
    return () => clearInterval(interval);
  }, [isConnected, handleRealTimeEvent]);

  const value: RealTimeContextType = {
    connection,
    isConnected,
    onlineUsers,
    recentActivity,
    systemAlerts,
    liveMetrics,
    subscribe,
    unsubscribe,
    sendMessage,
    acknowledgeAlert,
  };

  return <RealTimeContext.Provider value={value}>{children}</RealTimeContext.Provider>;
};

export const useRealTime = () => {
  const context = useContext(RealTimeContext);
  if (context === undefined) {
    throw new Error('useRealTime must be used within a RealTimeProvider');
  }
  return context;
}; 