import { useState, useEffect } from 'react';
import { fetchAdminOverview } from '../../services/adminService';
import AdminLayout from '../../components/admin/AdminLayout';
import TapeChartCalendar from '../../components/admin/TapeChartCalendar';

export default function AdminCalendarPage() {
  const [blockedDates, setBlockedDates] = useState([]);
  const load = () => {
    fetchAdminOverview().then((d) => setBlockedDates(d.blockedDates)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-serif-editorial text-4xl text-[#1B3B2B]">Offline Group & Maintenance Blocker</h1>
        <TapeChartCalendar blockedDates={blockedDates} onRefresh={load} />
      </div>
    </AdminLayout>
  );
}