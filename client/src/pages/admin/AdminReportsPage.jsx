import { useState, useEffect } from 'react';
import { fetchAdminOverview } from '../../services/adminService';
import AdminLayout from '../../components/admin/AdminLayout';
import AuditLogViewer from '../../components/admin/AuditLogViewer';

export default function AdminReportsPage() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    fetchAdminOverview().then((d) => setBookings(d.bookings)).catch(() => {});
  }, []);

  const downloadCSV = () => {
    const header = 'BookingCode,GuestName,Phone,CheckIn,CheckOut,Rooms,TotalAmount,Paid,Balance,Status\n';
    const rows = bookings
      .map((b) => `${b.bookingCode},"${b.guestName}",${b.guestPhone},${b.checkIn.slice(0, 10)},${b.checkOut.slice(0, 10)},${b.roomsBooked},${b.totalAmount},${b.amountPaid},${b.balanceDue},${b.bookingStatus}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rehoboth-resort-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-serif-editorial text-4xl text-[#1B3B2B]">Reports & Audit Trail</h1>
          <button onClick={downloadCSV} className="bg-[#1B3B2B] text-white px-5 py-2.5 text-xs uppercase tracking-widest">
            Export CSV Report
          </button>
        </div>
        <AuditLogViewer bookings={bookings} />
      </div>
    </AdminLayout>
  );
}