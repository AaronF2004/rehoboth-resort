import { useState, useEffect } from 'react';
import { fetchAdminOverview } from '../../services/adminService';
import AdminLayout from '../../components/admin/AdminLayout';
import BookingsDataTable from '../../components/admin/BookingsDataTable';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const load = () => {
    fetchAdminOverview().then((d) => setBookings(d.bookings)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-serif-editorial text-4xl text-[#1B3B2B]">All Reservations</h1>
        <BookingsDataTable bookings={bookings} onRefresh={load} />
      </div>
    </AdminLayout>
  );
}