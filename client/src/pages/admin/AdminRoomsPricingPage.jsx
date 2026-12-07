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
        <h1 className="font-serif-editorial text-4xl text-[#1B3B2B]">Rooms, Tariffs & Photos</h1>
        {rooms.map((r) => (
          <RoomAndMediaEditor key={r._id} room={r} onUpdated={load} />
        ))}
      </div>
    </AdminLayout>
  );
}