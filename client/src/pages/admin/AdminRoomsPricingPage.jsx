import { useState, useEffect } from 'react';
import { fetchAllRooms } from '../../services/roomService';
import AdminLayout from '../../components/admin/AdminLayout';
import RoomAndMediaEditor from '../../components/admin/RoomAndMediaEditor';

export default function AdminRoomsPricingPage() {
  const [rooms, setRooms] = useState([]);

  const load = () => {
    fetchAllRooms().then(setRooms).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#1B3B2B]">
            Rooms, Tariffs &amp; Photos
          </h1>
          <p className="text-xs text-[#525B56] mt-1">
            Manage Rehoboth Resort&apos;s 2 AC Rooms (₹3,300) and 2 Non-AC Rooms (₹2,800) tariffs and gallery photos.
          </p>
        </div>

        {rooms.map((r) => (
          <RoomAndMediaEditor key={r._id} room={r} onUpdated={load} />
        ))}
      </div>
    </AdminLayout>
  );
}