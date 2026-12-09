import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const upcomingAndActiveBlocks = (data?.blockedDates || []).filter((block) => {
    const end = new Date(block.endDate);
    end.setHours(23, 59, 59, 999);
    return end >= todayStart;
  });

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

        <div className="bg-white border border-[#E6DFD3] p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-serif-editorial text-2xl text-[#1B3B2B]">
              Offline & Maintenance Blocks
            </h2>
            <Link
              to="/admin/calendar"
              className="text-xs uppercase tracking-wider text-[#C67D3B] hover:underline font-semibold"
            >
              Manage Blocks →
            </Link>
          </div>

          {upcomingAndActiveBlocks.length === 0 ? (
            <p className="text-sm text-[#525B56]">
              No active or upcoming offline room blocks.
            </p>
          ) : (
            <div className="space-y-2.5">
              {upcomingAndActiveBlocks.map((block) => {
                const start = new Date(block.startDate);
                start.setHours(0, 0, 0, 0);
                const end = new Date(block.endDate);
                end.setHours(23, 59, 59, 999);
                const isToday = start <= todayEnd && end >= todayStart;

                return (
                  <div
                    key={block._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-[#E6DFD3] px-4 py-3 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-[#1F2421]">
                        {formatDate(block.startDate)} – {formatDate(block.endDate)}
                      </span>{' '}
                      <span className="text-[#525B56]">
                        ({block.unitsBlocked} {block.unitsBlocked === 1 ? 'room' : 'rooms'}) —{' '}
                        {block.reason}
                      </span>
                    </div>
                    <span
                      className={`self-start sm:self-auto text-[11px] uppercase tracking-wider px-2.5 py-0.5 font-semibold ${
                        isToday
                          ? 'bg-[#C67D3B]/15 text-[#9A5B22]'
                          : 'bg-[#1B3B2B]/10 text-[#1B3B2B]'
                      }`}
                    >
                      {isToday ? 'Active Today' : 'Upcoming'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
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