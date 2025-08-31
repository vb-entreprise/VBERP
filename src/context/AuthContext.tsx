/**
 * Authentication context for managing user authentication and authorization
 * @author VB Entreprise
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthUser, LoginCredentials, AuthSession, Permission } from '../types/auth';

interface AuthContextType {
  user: AuthUser | null;
  session: AuthSession | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  register: (data: any) => Promise<boolean>;
  refreshToken: () => Promise<boolean>;
  hasPermission: (permission: string, resource?: string) => boolean;
  hasRole: (roleName: string) => boolean;
  updateProfile: (data: Partial<AuthUser>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock admin user for demonstration
const mockAdminUser: AuthUser = {
  id: '1',
  email: 'admin@vbenterprise.com',
  firstName: 'Admin',
  lastName: 'User',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
  role: {
    id: 'admin',
    name: 'Administrator',
    description: 'Full system access',
    permissions: [
      { id: '1', name: 'manage_all', module: 'system', action: 'manage' },
      { id: '2', name: 'view_analytics', module: 'analytics', action: 'read' },
      { id: '3', name: 'manage_users', module: 'users', action: 'manage' },
      { id: '4', name: 'manage_clients', module: 'clients', action: 'manage' },
      { id: '5', name: 'manage_projects', module: 'projects', action: 'manage' },
    ],
    isActive: true,
  },
  permissions: [
    { id: '1', name: 'manage_all', module: 'system', action: 'manage' },
    { id: '2', name: 'view_analytics', module: 'analytics', action: 'read' },
    { id: '3', name: 'manage_users', module: 'users', action: 'manage' },
    { id: '4', name: 'manage_clients', module: 'clients', action: 'manage' },
    { id: '5', name: 'manage_projects', module: 'projects', action: 'manage' },
  ],
  isActive: true,
  lastLogin: new Date(),
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuthState = () => {
      try {
        const storedSession = localStorage.getItem('auth_session');
        if (storedSession) {
          const parsedSession: AuthSession = JSON.parse(storedSession);
          
          // Check if session is expired
          if (new Date(parsedSession.expiresAt) > new Date()) {
            setSession(parsedSession);
            setUser(parsedSession.user);
          } else {
            localStorage.removeItem('auth_session');
          }
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
        localStorage.removeItem('auth_session');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const login = useCallback(async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication - in real app, this would be an API call
      if (credentials.email === 'admin@vbenterprise.com' && credentials.password === 'admin123') {
        const newSession: AuthSession = {
          user: mockAdminUser,
          token: 'mock_jwt_token_' + Date.now(),
          refreshToken: 'mock_refresh_token_' + Date.now(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
        };

        setSession(newSession);
        setUser(mockAdminUser);
        
        if (credentials.rememberMe) {
          localStorage.setItem('auth_session', JSON.stringify(newSession));
        }
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setSession(null);
    localStorage.removeItem('auth_session');
  }, []);

  const register = useCallback(async (data: any): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock registration logic
      console.log('Registration data:', data);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshToken = useCallback(async (): Promise<boolean> => {
    try {
      if (!session) return false;
      
      // Simulate API call to refresh token
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newSession: AuthSession = {
        ...session,
        token: 'refreshed_token_' + Date.now(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      };
      
      setSession(newSession);
      localStorage.setItem('auth_session', JSON.stringify(newSession));
      
      return true;
    } catch (error) {
      console.error('Token refresh error:', error);
      logout();
      return false;
    }
  }, [session, logout]);

  const hasPermission = useCallback((permission: string, resource?: string): boolean => {
    if (!user) return false;
    
    // Check if user has the specific permission
    return user.permissions.some(p => 
      p.name === permission || 
      (p.action === 'manage' && p.module === 'system') // Admin has all permissions
    );
  }, [user]);

  const hasRole = useCallback((roleName: string): boolean => {
    if (!user) return false;
    return user.role.name.toLowerCase() === roleName.toLowerCase();
  }, [user]);

  const updateProfile = useCallback(async (data: Partial<AuthUser>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      
      if (session) {
        const updatedSession = { ...session, user: updatedUser };
        setSession(updatedSession);
        localStorage.setItem('auth_session', JSON.stringify(updatedSession));
      }
      
      return true;
    } catch (error) {
      console.error('Profile update error:', error);
      return false;
    }
  }, [user, session]);

  const value = {
    user,
    session,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    register,
    refreshToken,
    hasPermission,
    hasRole,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 