import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import ProtectedRoute from './components/common/ProtectedRoute';
import { useBrowserNavigation } from './hooks/useBrowserNavigation';

import HomePage from './pages/guest/HomePage';
import StayRoomsPage from './pages/guest/StayRoomsPage';
import DinePage from './pages/guest/DinePage';
import DiscoverMalvanPage from './pages/guest/DiscoverMalvanPage';
import GalleryPage from './pages/guest/GalleryPage';
import CheckoutPage from './pages/guest/CheckoutPage';
import VoucherPage from './pages/guest/VoucherPage';
import ManageBookingPage from './pages/guest/ManageBookingPage';
import PoliciesPage from './pages/guest/PoliciesPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminCalendarPage from './pages/admin/AdminCalendarPage';
import AdminRoomsPricingPage from './pages/admin/AdminRoomsPricingPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';

function GuestShell() {
  useBrowserNavigation();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<GuestShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/stay" element={<StayRoomsPage />} />
        <Route path="/dine" element={<DinePage />} />
        <Route path="/discover" element={<DiscoverMalvanPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/voucher/:code" element={<VoucherPage />} />
        <Route path="/manage-booking" element={<ManageBookingPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
      <Route path="/admin/bookings" element={<ProtectedRoute><AdminBookingsPage /></ProtectedRoute>} />
      <Route path="/admin/calendar" element={<ProtectedRoute><AdminCalendarPage /></ProtectedRoute>} />
      <Route path="/admin/rooms" element={<ProtectedRoute><AdminRoomsPricingPage /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute><AdminReportsPage /></ProtectedRoute>} />
    </Routes>
  );
}