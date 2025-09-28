import React from 'react';
import { AuthProvider } from './context/AuthContext.jsx';
import { AppProvider } from './context/AppContext.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { useApp } from './context/AppContext.jsx';
import Landing from './components/Landing';
import Auth from './components/Auth';
import CitizenDashboard from './components/CitizenDashboard';
import AdminDashboard from './components/AdminDashboard';

const AppContent = () => {
  const { isAuthenticated, user } = useAuth();
  const { currentView } = useApp();

  if (isAuthenticated && user) {
    return user.role === 'citizen' ? <CitizenDashboard /> : <AdminDashboard />;
  }
  switch (currentView) {
    case 'login':
      return <Auth mode="login" />;
    case 'signup':
      return <Auth mode="signup" />;
    case 'citizen-dashboard':
      return <CitizenDashboard />;
    case 'admin-dashboard':
      return <AdminDashboard />;
    default:
      return <Landing />;
  }
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
