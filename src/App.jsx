import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import EmpleadosPage from './pages/EmpleadosPage';
import ClientesPage from './pages/ClientesPage';
import PlanesPage from './pages/PlanesPage';
import SuscripcionesPage from './pages/SuscripcionesPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
  <Route path="/empleados" element={<ProtectedRoute><EmpleadosPage /></ProtectedRoute>} />
  <Route path="/clientes" element={<ProtectedRoute><ClientesPage /></ProtectedRoute>} />
  <Route path="/planes" element={<ProtectedRoute><PlanesPage /></ProtectedRoute>} />
  <Route path="/suscripciones" element={<ProtectedRoute><SuscripcionesPage /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
