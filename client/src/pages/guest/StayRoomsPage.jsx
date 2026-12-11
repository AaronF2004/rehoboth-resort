import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { useAvailability } from '../../hooks/useAvailability';
import { getSessionToken } from '../../utils/formatters';
import ReservationStyleBar from '../../components/booking/ReservationStyleBar';
import RoomSelectionCard from '../../components/booking/RoomSelectionCard';
import PageLoader from '../../components/common/PageLoader';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

export default function StayRoomsPage() {
  const navigate = useNavigate();
  const { bookingDraft, updateDraft } = useBooking();
  const { rooms, loading, error } = useAvailability(bookingDraft);

  useEffect(() => {
    const sessionToken = getSessionToken();
    fetch(`${API_BASE}/bookings/release-hold`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionToken }),
    }).catch(() => {});
  }, []);

  const handleSelectRoom = (room) => {
    updateDraft({ selectedRoom: room });
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Stay at Rehoboth</p>
        <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
          Select Your Malvan Retreat
        </h1>
      </div>

      <ReservationStyleBar />

      {loading && <PageLoader label="Checking live room availability..." />}
      {error && <p className="bg-red-50 text-red-700 p-4 text-sm border border-red-200">{error}</p>}

      <div className="space-y-8">
        {rooms.map((room) => (
          <RoomSelectionCard
            key={room._id}
            room={room}
            roomsRequested={bookingDraft.roomsBooked}
            onSelect={handleSelectRoom}
          />
        ))}
      </div>
    </div>
  );
}