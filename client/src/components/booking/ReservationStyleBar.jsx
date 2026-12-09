import { useBooking } from '../../context/BookingContext';
import { getTodayInputDate } from '../../utils/dateHelpers';

export default function ReservationStyleBar() {
  const { bookingDraft, updateDraft } = useBooking();

  return (
    <div className="bg-white border border-[#E6DFD3] p-4 sm:p-6 shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-4 mb-4 border-b border-[#E6DFD3]">
        <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#525B56] shrink-0">
          Reservation Style:
        </span>

        <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
          {['individual', 'group'].map((style) => (
            <button
              key={style}
              type="button"
              onClick={() =>
                updateDraft({
                  reservationType: style,
                  roomsBooked: style === 'group' ? 4 : 1,
                  adults: style === 'group' ? 16 : 2,
                })
              }
              className={`px-2.5 sm:px-4 py-2 sm:py-1.5 text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-center leading-tight transition ${
                bookingDraft.reservationType === style
                  ? 'bg-[#1B3B2B] text-[#FAF8F4]'
                  : 'bg-[#F2EDE4] text-[#1F2421] hover:bg-[#E6DFD3]'
              }`}
            >
              {style === 'individual' ? 'Individual / Family' : 'Group Buyout (Up to 20+)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Check-In (11 AM) *
          </label>
          <input
            type="date"
            required
            min={getTodayInputDate()}
            value={bookingDraft.checkIn}
            onChange={(e) => updateDraft({ checkIn: e.target.value })}
            className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Check-Out (10 AM) *
          </label>
          <input
            type="date"
            required
            min={bookingDraft.checkIn}
            value={bookingDraft.checkOut}
            onChange={(e) => updateDraft({ checkOut: e.target.value })}
            className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Rooms
          </label>
          <select
            value={bookingDraft.roomsBooked}
            onChange={(e) => updateDraft({ roomsBooked: Number(e.target.value) })}
            className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 4 ? '(All 4 Rooms)' : 'Room'}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Adults
          </label>
          <input
            type="number"
            min={1}
            max={24}
            value={bookingDraft.adults}
            onChange={(e) => updateDraft({ adults: Number(e.target.value) })}
            className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
            Extra Mattresses
          </label>
          <input
            type="number"
            min={0}
            max={8}
            value={bookingDraft.extraBeds}
            onChange={(e) => updateDraft({ extraBeds: Number(e.target.value) })}
            className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}