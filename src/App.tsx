import { useEffect } from 'react';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db, testConnection } from './lib/firebase';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import AppLayout from './components/layout/AppLayout';
import AuthPage from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import MenuPage from './pages/Menu';
import PaymentsPage from './pages/Payments';
import AnalyticsPage from './pages/Analytics';
import ComplaintsPage from './pages/Complaints';
import InventoryPage from './pages/Inventory';
import StaffPage from './pages/Staff';
import LandingPage from './pages/Landing';

function AuthenticatedApp() {
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={isAdmin ? <AdminDashboard /> : <StudentDashboard />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/complaints" element={<ComplaintsPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/staff" element={<StaffPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default function App() {
  const { user, loading } = useAuth();

  useEffect(() => {
    testConnection();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 mesh-bg noise-overlay">
        <div className="flex flex-col items-center gap-8 relative z-10">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-brand-500/20 rounded-[2rem] animate-[spin_3s_linear_infinite]" />
            <div className="absolute inset-0 w-20 h-20 border-t-4 border-brand-500 rounded-[2rem] animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-2 h-2 bg-brand-500 rounded-full animate-ping" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-slate-900 font-mono font-black uppercase tracking-[0.4em] text-[10px]">MessManager Ultra v4.0</p>
            <p className="text-brand-600 font-mono font-bold animate-pulse text-[9px] uppercase tracking-widest">Initializing Node Analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {user ? (
          <Route path="/*" element={<AuthenticatedApp />} />
        ) : (
          <>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </Router>
  );
}
