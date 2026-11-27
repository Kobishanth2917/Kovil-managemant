import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import { TempleStoreProvider, useTempleStore } from './hooks/useTempleStore';
import PublicLayout from './layouts/PublicLayout';

import Home from './pages/Home';
import About from './pages/About';
import Pooja from './pages/Pooja';
import Festivals from './pages/Festivals';
import Gallery from './pages/Gallery';
import Donations from './pages/Donations';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

import DevoteeDashboard from './pages/devotee/DevoteeDashboard';
import DevoteeBookings from './pages/devotee/DevoteeBookings';
import DevoteeBookingDetails from './pages/devotee/DevoteeBookingDetails';
import DevoteeDonations from './pages/devotee/DevoteeDonations';
import DevoteeProfile from './pages/devotee/DevoteeProfile';

import PriestDashboard from './pages/priest/PriestDashboard';
import PriestRequests from './pages/priest/PriestRequests';
import PriestSchedule from './pages/priest/PriestSchedule';
import PriestCompleted from './pages/priest/PriestCompleted';
import PriestNotifications from './pages/priest/PriestNotifications';
import PriestProfile from './pages/priest/PriestProfile';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPoojas from './pages/admin/AdminPoojas';
import AdminBookings from './pages/admin/AdminBookings';
import AdminFestivals from './pages/admin/AdminFestivals';
import AdminGallery from './pages/admin/AdminGallery';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminPriests from './pages/admin/AdminPriests';
import AdminDevotees from './pages/admin/AdminDevotees';
import AdminDonations from './pages/admin/AdminDonations';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RoleRoute({ allowedRole, children }) {
  const { currentUser } = useTempleStore();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== allowedRole) {
    const fallback =
      currentUser.role === 'ADMIN'
        ? '/admin/dashboard'
        : currentUser.role === 'PRIEST'
          ? '/priest/dashboard'
          : '/devotee/dashboard';
    return <Navigate to={fallback} replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/pooja" element={<PublicLayout><Pooja /></PublicLayout>} />
        <Route path="/festivals" element={<PublicLayout><Festivals /></PublicLayout>} />
        <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
        <Route path="/donations" element={<PublicLayout><Donations /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />

        {/* Devotee Routes */}
        <Route
          path="/devotee/dashboard"
          element={<RoleRoute allowedRole="DEVOTEE"><DevoteeDashboard /></RoleRoute>}
        />
        <Route
          path="/devotee/bookings"
          element={<RoleRoute allowedRole="DEVOTEE"><DevoteeBookings /></RoleRoute>}
        />
        <Route
          path="/devotee/bookings/:id"
          element={<RoleRoute allowedRole="DEVOTEE"><DevoteeBookingDetails /></RoleRoute>}
        />
        <Route
          path="/devotee/donations"
          element={<RoleRoute allowedRole="DEVOTEE"><DevoteeDonations /></RoleRoute>}
        />
        <Route
          path="/devotee/profile"
          element={<RoleRoute allowedRole="DEVOTEE"><DevoteeProfile /></RoleRoute>}
        />

        {/* Priest Routes */}
        <Route
          path="/priest/dashboard"
          element={<RoleRoute allowedRole="PRIEST"><PriestDashboard /></RoleRoute>}
        />
        <Route
          path="/priest/requests"
          element={<RoleRoute allowedRole="PRIEST"><PriestRequests /></RoleRoute>}
        />
        <Route
          path="/priest/schedule"
          element={<RoleRoute allowedRole="PRIEST"><PriestSchedule /></RoleRoute>}
        />
        <Route
          path="/priest/completed"
          element={<RoleRoute allowedRole="PRIEST"><PriestCompleted /></RoleRoute>}
        />
        <Route
          path="/priest/notifications"
          element={<RoleRoute allowedRole="PRIEST"><PriestNotifications /></RoleRoute>}
        />
        <Route
          path="/priest/profile"
          element={<RoleRoute allowedRole="PRIEST"><PriestProfile /></RoleRoute>}
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={<RoleRoute allowedRole="ADMIN"><AdminDashboard /></RoleRoute>}
        />
        <Route
          path="/admin/poojas"
          element={<RoleRoute allowedRole="ADMIN"><AdminPoojas /></RoleRoute>}
        />
        <Route
          path="/admin/bookings"
          element={<RoleRoute allowedRole="ADMIN"><AdminBookings /></RoleRoute>}
        />
        <Route
          path="/admin/festivals"
          element={<RoleRoute allowedRole="ADMIN"><AdminFestivals /></RoleRoute>}
        />
        <Route
          path="/admin/gallery"
          element={<RoleRoute allowedRole="ADMIN"><AdminGallery /></RoleRoute>}
        />
        <Route
          path="/admin/announcements"
          element={<RoleRoute allowedRole="ADMIN"><AdminAnnouncements /></RoleRoute>}
        />
        <Route
          path="/admin/priests"
          element={<RoleRoute allowedRole="ADMIN"><AdminPriests /></RoleRoute>}
        />
        <Route
          path="/admin/devotees"
          element={<RoleRoute allowedRole="ADMIN"><AdminDevotees /></RoleRoute>}
        />
        <Route
          path="/admin/donations"
          element={<RoleRoute allowedRole="ADMIN"><AdminDonations /></RoleRoute>}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <TempleStoreProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TempleStoreProvider>
    </LanguageProvider>
  );
}
