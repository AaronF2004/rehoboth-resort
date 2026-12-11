import { useState } from 'react';
import { getBookingVoucher, cancelReservation } from '../../services/bookingService';
import { formatReadableDate } from '../../utils/dateHelpers';
import CancellationModal from '../../components/booking/CancellationModal';

export default function ManageBookingPage() {
  const [bookingCode, setBookingCode] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [booking, setBooking] = useState(null);
  const [showCancel, setShowCancel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleLookup = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const data = await getBookingVoucher(bookingCode.trim());
      setBooking(data);
    } catch (err) {
      setBooking(null);
      setMsg(err.response?.data?.message || 'Booking not found.');
    }
  };

  const handleCancel = async () => {
    setLoading(true);
    try {
      const updated = await cancelReservation({ bookingCode, guestPhone });
      setBooking(updated);
      setShowCancel(false);
      setMsg('Reservation cancelled successfully. Confirmation sent to your email.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Unable to cancel reservation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 space-y-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Guest Portal</p>
        <h1 className="mt-2 font-serif-editorial text-4xl text-[#1B3B2B]">Manage Your Reservation</h1>
      </div>

      <form onSubmit={handleLookup} className="bg-white border border-[#E6DFD3] p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Booking ID (e.g. REH-2026-4821)"
            value={bookingCode}
            onChange={(e) => setBookingCode(e.target.value)}
            className="border border-[#D5CEC2] px-3 py-2.5 text-sm uppercase"
          />
          <input
            type="tel"
            required
            placeholder="Registered Mobile Number"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            className="border border-[#D5CEC2] px-3 py-2.5 text-sm"
          />
        </div>
        <button type="submit" className="w-full bg-[#1B3B2B] py-3 text-xs uppercase tracking-widest text-white">
          Find Reservation
        </button>
      </form>

      {msg && <p className="p-4 bg-[#F2EDE4] border border-[#D5CEC2] text-sm">{msg}</p>}

      {booking && (
        <div className="bg-white border border-[#E6DFD3] p-6 space-y-3 text-sm">
          <p><strong>Guest:</strong> {booking.guestName}</p>
          <p>
            <strong>Accommodation:</strong>{' '}
            {booking.room?.name || 'Deluxe Garden-View Room'} ({booking.roomsBooked} Room{booking.roomsBooked > 1 ? 's' : ''})
          </p>
          <p className={booking.bookingStatus === 'cancelled' ? 'text-red-600 font-semibold' : ''}>
            <strong>Dates:</strong> {formatReadableDate(booking.checkIn)} to {formatReadableDate(booking.checkOut)} ({booking.bookingStatus.toUpperCase()})
          </p>
          {booking.bookingStatus === 'confirmed' && (
            <button
              type="button"
              onClick={() => setShowCancel(true)}
              className="mt-2 bg-red-700 text-white px-5 py-2 text-xs uppercase tracking-wider"
            >
              Cancel Reservation
            </button>
          )}
        </div>
      )}

      {showCancel && (
        <CancellationModal
          booking={booking}
          loading={loading}
          onClose={() => setShowCancel(false)}
          onConfirm={handleCancel}
        />
      )}
    </div>
  );
}