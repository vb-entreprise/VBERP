/**
 * Login page component
 * @author VB Entreprise
 */
import React from 'react';
import { Navigate } from 'react-router-dom';
import { LoginForm } from '../components/UI/LoginForm';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/UI/Logo';

const LoginPage: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo />
          <h1 className="text-3xl font-bold text-gray-900 mt-4">VB Enterprise</h1>
          <p className="text-gray-600 mt-2">Business Management Dashboard</p>
        </div>
        
        <LoginForm 
          onSuccess={() => {
            // Navigation will be handled by the useAuth hook
          }}
          onRegisterClick={() => {
            // Handle registration navigation if needed
            console.log('Register clicked');
          }}
        />
      </div>
    </div>
  );
};

export default LoginPage; 