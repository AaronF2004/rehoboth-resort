import { useState } from 'react';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createWalkInReservation({
      ...form,
      mealPreference: {
        advanceFoodRequest: form.advanceFoodRequest,
        dietType: form.advanceFoodRequest ? form.dietType : 'None',
        notes: form.mealNotes,
      },
    });
    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
      <form onSubmit={handleSubmit} className="bg-white max-w-lg w-full p-6 space-y-4 border border-[#E6DFD3]">
        <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Log Direct Phone / Walk-In Booking</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <input
            required
            placeholder="Guest Name"
            value={form.guestName}
            onChange={(e) => setForm({ ...form, guestName: e.target.value })}
            className="border p-2"
          />
          <input
            required
            placeholder="Phone Number"
            value={form.guestPhone}
            onChange={(e) => setForm({ ...form, guestPhone: e.target.value })}
            className="border p-2"
          />
          <input
            type="date"
            required
            value={form.checkIn}
            onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
            className="border p-2"
          />
          <input
            type="date"
            required
            value={form.checkOut}
            onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
            className="border p-2"
          />
          <select
            value={form.roomsBooked}
            onChange={(e) => setForm({ ...form, roomsBooked: Number(e.target.value) })}
            className="border p-2"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n} Room(s)</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Adults"
            value={form.adults}
            onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })}
            className="border p-2"
          />
          <input
            type="number"
            placeholder="Custom Total ₹ (optional)"
            value={form.customTotalAmount}
            onChange={(e) => setForm({ ...form, customTotalAmount: e.target.value })}
            className="border p-2"
          />
          <input
            type="number"
            placeholder="Advance Received ₹"
            value={form.amountPaid}
            onChange={(e) => setForm({ ...form, amountPaid: Number(e.target.value) })}
            className="border p-2"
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
            className="w-full border p-2 text-sm"
          />
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 border text-xs uppercase">Cancel</button>
          <button type="submit" className="px-5 py-2 bg-[#1B3B2B] text-white text-xs uppercase">Save Booking</button>
        </div>
      </form>
    </div>
  );
}