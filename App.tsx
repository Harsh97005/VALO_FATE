
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout.tsx';
import { Landing } from './pages/Landing.tsx';
import { Login } from './pages/Login.tsx';
import { Register } from './pages/Register.tsx';
import { Dashboard } from './pages/Dashboard.tsx';
import { History } from './pages/History.tsx';
import { FortuneDisplay } from './pages/FortuneDisplay.tsx';
import { AuthState, UserProfile } from './types.ts';
import { db } from './services/dataService.ts';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = db.getSession();
    if (session) {
      setAuth({
        user: session.user,
        token: session.token,
        isAuthenticated: true
      });
    }
    setLoading(false);
  }, []);

  const handleLogin = (user: UserProfile, token: string) => {
    const session = { user, token };
    db.setSession(session);
    setAuth({ user, token, isAuthenticated: true });
  };

  const handleLogout = () => {
    db.setSession(null);
    setAuth({ user: null, token: null, isAuthenticated: false });
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0f1923]">
        <div className="w-16 h-16 border-4 border-valorant-red border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Layout user={auth.user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Landing isAuthenticated={auth.isAuthenticated} />} />
          <Route 
            path="/login" 
            element={auth.isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={auth.isAuthenticated ? <Navigate to="/dashboard" /> : <Register onLogin={handleLogin} />} 
          />
          <Route 
            path="/dashboard" 
            element={auth.isAuthenticated ? <Dashboard user={auth.user!} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/fortune" 
            element={auth.isAuthenticated ? <FortuneDisplay user={auth.user!} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/history" 
            element={auth.isAuthenticated ? <History user={auth.user!} /> : <Navigate to="/login" />} 
          />
          <Route path="*" element={<Navigate to={auth.isAuthenticated ? "/dashboard" : "/"} />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;