import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Layout from './components/ui/Layout';
import Welcome from './pages/Welcome';
import Onboarding from './pages/Subscriber/Onboarding';
import Consent from './pages/Subscriber/Consent';
import PoPLayout from './components/layout/PoPLayout';
import AdminLayout from './components/layout/AdminLayout';
import RegulatoryLayout from './components/layout/RegulatoryLayout';
import PoPDashboard from './pages/PoP/Dashboard';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminApplications from './pages/Admin/Applications';
import AdminCompliance from './pages/Admin/Compliance';
import RegulatoryPanel from './pages/Regulatory/Panel';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Subscriber Flow (New) */}
        <Route path="/subscriber" element={<Layout />}>
          <Route index element={<Navigate to="welcome" replace />} />
          <Route path="welcome" element={<Welcome />} />
          <Route path="onboarding" element={<Onboarding />} />
          <Route path="consent" element={<Consent />} />
        </Route>

        <Route path="/pop/*" element={<ProtectedRoute allowedRoles={['pop', 'admin']} />}>
          <Route path="*" element={<PoPLayout />}>
            <Route index element={<PoPDashboard />} />
          </Route>
        </Route>

        <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="compliance" element={<AdminCompliance />} />
          </Route>
        </Route>

        <Route path="/regulatory/*" element={<ProtectedRoute allowedRoles={['regulator', 'admin']} />}>
          <Route path="*" element={<RegulatoryLayout />}>
            <Route index element={<RegulatoryPanel />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
