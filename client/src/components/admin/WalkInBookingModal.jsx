import { useState, useEffect } from 'react';
import { createWalkInReservation } from '../../services/adminService';
import { getTodayInputDate, getTomorrowInputDate } from '../../utils/dateHelpers';

export default function WalkInBookingModal({ rooms = [], onClose, onCreated }) {
  const [form, setForm] = useState({
    roomId: rooms[0]?._id || '',
    roomsBooked: 1,
    reservationType: 'individual',
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    checkIn: getTodayInputDate(),
    checkOut: getTomorrowInputDate(),
    adults: 2,
    amountPaid: 0,
    customTotalAmount: '',
    advanceFoodRequest: false,
    dietType: 'Both',
    mealNotes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!form.roomId && rooms.length > 0) {
      setForm((prev) => ({ ...prev, roomId: rooms[0]._id }));
    }
  }, [rooms, form.roomId]);

  const selectedRoom = rooms.find((r) => r._id === form.roomId);
  const maxUnits = selectedRoom?.totalUnits || 2;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await createWalkInReservation({
        ...form,
        roomsBooked: Math.min(Number(form.roomsBooked), maxUnits),
        mealPreference: {
          advanceFoodRequest: form.advanceFoodRequest,
          dietType: form.advanceFoodRequest ? form.dietType : 'None',
          notes: form.mealNotes,
        },
      });
      onCreated();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to log walk-in booking for these dates.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-lg w-full p-6 space-y-4 border border-[#E6DFD3]"
      >
        <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">
          Log Direct Phone / Walk-In Booking
        </h3>

        {error && (
          <p className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-xs">
            {error}
          </p>
        )}

        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Room Type (AC ₹3,300 / Non-AC ₹2,800) *
          </label>
          <select
            required
            value={form.roomId}
            onChange={(e) =>
              setForm({
                ...form,
                roomId: e.target.value,
                roomsBooked: 1,
              })
            }
            className="w-full border border-[#D5CEC2] p-2 text-sm bg-white"
          >
            {rooms.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name} — ₹{r.pricePerNight}/night ({r.totalUnits} Rooms)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <input
            required
            placeholder="Guest Name"
            value={form.guestName}
            onChange={(e) => setForm({ ...form, guestName: e.target.value })}
            className="border border-[#D5CEC2] p-2"
          />
          <input
            required
            placeholder="Phone Number"
            value={form.guestPhone}
            onChange={(e) => setForm({ ...form, guestPhone: e.target.value })}
            className="border border-[#D5CEC2] p-2"
          />
          <div>
            <label className="block text-[10px] uppercase text-[#525B56] mb-0.5">Check-In</label>
            <input
              type="date"
              required
              value={form.checkIn}
              onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
              className="w-full border border-[#D5CEC2] p-2"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase text-[#525B56] mb-0.5">Check-Out</label>
            <input
              type="date"
              required
              value={form.checkOut}
              onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
              className="w-full border border-[#D5CEC2] p-2"
            />
          </div>
          <select
            value={form.roomsBooked}
            onChange={(e) => setForm({ ...form, roomsBooked: Number(e.target.value) })}
            className="border border-[#D5CEC2] p-2 bg-white"
          >
            {Array.from({ length: maxUnits }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Room' : 'Rooms'}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            max={16}
            placeholder="Adults"
            value={form.adults}
            onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })}
            className="border border-[#D5CEC2] p-2"
          />
          <input
            type="number"
            placeholder="Custom Total ₹ (optional)"
            value={form.customTotalAmount}
            onChange={(e) => setForm({ ...form, customTotalAmount: e.target.value })}
            className="border border-[#D5CEC2] p-2"
          />
          <input
            type="number"
            placeholder="Advance Received ₹"
            value={form.amountPaid}
            onChange={(e) => setForm({ ...form, amountPaid: Number(e.target.value) })}
            className="border border-[#D5CEC2] p-2"
          />
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.advanceFoodRequest}
            onChange={(e) => setForm({ ...form, advanceFoodRequest: e.target.checked })}
          />
          <span>Advance Homemade Malvani Food Requested</span>
        </label>

        {form.advanceFoodRequest && (
          <input
            placeholder="Meal notes (e.g., 8 Non-Veg thalis for dinner)"
            value={form.mealNotes}
            onChange={(e) => setForm({ ...form, mealNotes: e.target.value })}
            className="w-full border border-[#D5CEC2] p-2 text-sm"
          />
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-[#D5CEC2] text-xs uppercase"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 bg-[#1B3B2B] text-white text-xs uppercase disabled:opacity-50"
          >
            {submitting ? 'Saving...' : 'Save Booking'}
          </button>
        </div>
      </form>
    </div>
  );
}