/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import IntegerSimulation from './components/simulations/IntegerSimulation';
import RotationalSimulation from './components/simulations/RotationalSimulation';
import ReflectionalSimulation from './components/simulations/ReflectionalSimulation';
import Navbar from './components/Navbar';

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {user && <Navbar user={user} onLogout={handleLogout} />}
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/login" 
              element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
            />
            <Route 
              path="/" 
              element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin" 
              element={user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/" />} 
            />
            <Route 
              path="/learn/integer" 
              element={user ? <IntegerSimulation user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/learn/rotational" 
              element={user ? <RotationalSimulation user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/learn/reflectional" 
              element={user ? <ReflectionalSimulation user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
