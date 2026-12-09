import { useState, useEffect } from 'react';
import { fetchAdminOverview } from '../../services/adminService';
import { fetchAllRooms } from '../../services/roomService';
import AdminLayout from '../../components/admin/AdminLayout';
import KpiSummaryCards from '../../components/admin/KpiSummaryCards';
import FrontDeskBoard from '../../components/admin/FrontDeskBoard';
import KitchenPrepSheet from '../../components/admin/KitchenPrepSheet';
import WalkInBookingModal from '../../components/admin/WalkInBookingModal';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [showWalkIn, setShowWalkIn] = useState(false);

  const loadData = () => {
    fetchAdminOverview().then(setData).catch(() => {});
    fetchAllRooms().then(setRooms).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl text-[#1B3B2B]">
              Daily Operations
            </h1>
            <p className="text-xs text-[#525B56] mt-0.5">
              Rehoboth Resort Front Desk & Malvani Kitchen Prep
            </p>
          </div>
          <button
            onClick={() => setShowWalkIn(true)}
            className="w-full sm:w-auto bg-[#C67D3B] hover:bg-[#b56f30] transition-colors text-white px-5 py-3 sm:py-2.5 text-xs uppercase tracking-widest font-semibold text-center"
          >
            + Log Phone / Walk-In Booking
          </button>
        </div>

        <KpiSummaryCards stats={data?.stats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <FrontDeskBoard arrivals={data?.todayCheckIns} onRefresh={loadData} />
          <KitchenPrepSheet prepList={data?.kitchenPrepList} />
        </div>

        {showWalkIn && (
          <WalkInBookingModal
            rooms={rooms}
            onClose={() => setShowWalkIn(false)}
            onCreated={loadData}
          />
        )}
      </div>
    </AdminLayout>
  );
}