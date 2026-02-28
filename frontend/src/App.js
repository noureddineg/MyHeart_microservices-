import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PatientDashboard from './pages/PatientDashboard';
import MedecinDashboard from './pages/MedecinDashboard';
import RdvPage from './pages/RdvPage';
import MedecinsPage from './pages/MedecinsPage';
import PatientsPage from './pages/PatientsPage';
import FacturesPage from './pages/FacturesPage';
import DossierPage from './pages/DossierPage';
import LaboPage from './pages/LaboPage';
import OrdonnancesPage from './pages/OrdonnancesPage';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    error: { main: '#e53e3e' },
    background: { default: '#f8fafc' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
  },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Chargement...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/" replace /> : <RegisterPage />} />

      {/* Patient routes */}
      <Route path="/patient/dashboard" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/rdv" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN']}><RdvPage /></ProtectedRoute>} />
      <Route path="/patient/dossier" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN', 'MEDECIN']}><DossierPage /></ProtectedRoute>} />
      <Route path="/patient/factures" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN']}><FacturesPage /></ProtectedRoute>} />
      <Route path="/patient/labo" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN', 'MEDECIN']}><LaboPage /></ProtectedRoute>} />
      <Route path="/patient/ordonnances" element={<ProtectedRoute allowedRoles={['PATIENT', 'ADMIN', 'MEDECIN', 'PHARMACIEN']}><OrdonnancesPage /></ProtectedRoute>} />

      {/* Médecin routes */}
      <Route path="/medecin/dashboard" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN']}><MedecinDashboard /></ProtectedRoute>} />
      <Route path="/medecin/rdv" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN']}><RdvPage /></ProtectedRoute>} />
      <Route path="/medecin/patients" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN']}><PatientsPage /></ProtectedRoute>} />
      <Route path="/medecin/consultations" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN']}><DossierPage /></ProtectedRoute>} />
      <Route path="/medecin/ordonnances" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN', 'PHARMACIEN']}><OrdonnancesPage /></ProtectedRoute>} />
      <Route path="/medecin/labo" element={<ProtectedRoute allowedRoles={['MEDECIN', 'ADMIN', 'LABORANTIN']}><LaboPage /></ProtectedRoute>} />

      {/* Shared */}
      <Route path="/medecins" element={<ProtectedRoute><MedecinsPage /></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['ADMIN']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/admin/patients" element={<ProtectedRoute allowedRoles={['ADMIN']}><PatientsPage /></ProtectedRoute>} />
      <Route path="/admin/medecins" element={<ProtectedRoute allowedRoles={['ADMIN']}><MedecinsPage /></ProtectedRoute>} />
      <Route path="/admin/rdv" element={<ProtectedRoute allowedRoles={['ADMIN']}><RdvPage /></ProtectedRoute>} />
      <Route path="/admin/factures" element={<ProtectedRoute allowedRoles={['ADMIN']}><FacturesPage /></ProtectedRoute>} />
      <Route path="/admin/labo" element={<ProtectedRoute allowedRoles={['ADMIN']}><LaboPage /></ProtectedRoute>} />
      <Route path="/admin/ordonnances" element={<ProtectedRoute allowedRoles={['ADMIN']}><OrdonnancesPage /></ProtectedRoute>} />

      {/* Root redirect */}
      <Route path="/" element={
        user ? (
          user.role === 'MEDECIN' ? <Navigate to="/medecin/dashboard" replace /> :
          user.role === 'ADMIN' ? <Navigate to="/admin/dashboard" replace /> :
          <Navigate to="/patient/dashboard" replace />
        ) : <Navigate to="/login" replace />
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
