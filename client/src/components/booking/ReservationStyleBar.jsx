import { useBooking } from '../../context/BookingContext';
import { getTodayInputDate } from '../../utils/dateHelpers';

export default function ReservationStyleBar() {
  const { bookingDraft, updateDraft } = useBooking();

  const handleAdultsChange = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      updateDraft({ adults: '' });
      return;
    }
    const cleaned = raw.replace(/^0+(?=\d)/, '');
    const parsed = Math.min(24, Math.max(1, Number(cleaned)));
    updateDraft({ adults: Number.isNaN(parsed) ? '' : parsed });
  };

  const handleAdultsBlur = () => {
    if (bookingDraft.adults === '' || Number(bookingDraft.adults) < 1) {
      updateDraft({ adults: 1 });
    }
  };

  const handleExtraBedsChange = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      updateDraft({ extraBeds: '' });
      return;
    }
    const cleaned = raw.replace(/^0+(?=\d)/, '');
    const parsed = Math.min(8, Math.max(0, Number(cleaned)));
    updateDraft({ extraBeds: Number.isNaN(parsed) ? '' : parsed });
  };

  const handleExtraBedsBlur = () => {
    if (bookingDraft.extraBeds === '' || Number(bookingDraft.extraBeds) < 0) {
      updateDraft({ extraBeds: 0 });
    }
  };

  return (
    <div className="bg-[#FAF8F4] text-[#1F2421] border border-[#E6DFD3] border-t-4 border-t-[#C67D3B] p-5 sm:p-7 shadow-md overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E6DFD3]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
          <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#525B56] font-medium shrink-0">
            Reservation Style:
          </span>

          <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
            {[
              { id: 'individual', label: 'Individual / Family' },
              { id: 'group', label: 'Group Stay (2 Rooms)' },
            ].map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() =>
                  updateDraft({
                    reservationType: style.id,
                    roomsBooked: style.id === 'group' ? 2 : 1,
                    adults: style.id === 'group' ? 8 : 2,
                  })
                }
                className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs uppercase tracking-wider font-medium text-center leading-tight transition ${
                  bookingDraft.reservationType === style.id
                    ? 'bg-[#1B3B2B] text-[#FAF8F4] shadow-sm'
                    : 'bg-[#F2EDE4] text-[#1F2421] hover:bg-[#E6DFD3]'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        <span className="hidden md:inline-block text-[11px] uppercase tracking-wider text-[#525B56]">
          2 AC Rooms • 2 Non-AC Rooms
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-3">
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1.5">
            Check-In (11:00 AM) *
          </label>
          <input
            type="date"
            required
            min={getTodayInputDate()}
            value={bookingDraft.checkIn}
            onChange={(e) => updateDraft({ checkIn: e.target.value })}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm focus:border-[#1B3B2B] outline-none"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1.5">
            Check-Out (10:00 AM) *
          </label>
          <input
            type="date"
            required
            min={bookingDraft.checkIn}
            value={bookingDraft.checkOut}
            onChange={(e) => updateDraft({ checkOut: e.target.value })}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm focus:border-[#1B3B2B] outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1.5">
            Rooms
          </label>
          <select
            value={bookingDraft.roomsBooked > 2 ? 2 : bookingDraft.roomsBooked}
            onChange={(e) => updateDraft({ roomsBooked: Number(e.target.value) })}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm focus:border-[#1B3B2B] outline-none"
          >
            {[1, 2].map((n) => (
              <option key={n} value={n}>
                {n} {n === 2 ? 'Rooms (Both)' : 'Room'}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1.5">
            Adults
          </label>
          <input
            type="number"
            min={1}
            max={24}
            value={bookingDraft.adults}
            onChange={handleAdultsChange}
            onBlur={handleAdultsBlur}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm focus:border-[#1B3B2B] outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1.5">
            Extra Mattresses
          </label>
          <input
            type="number"
            min={0}
            max={8}
            value={bookingDraft.extraBeds}
            onChange={handleExtraBedsChange}
            onBlur={handleExtraBedsBlur}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm focus:border-[#1B3B2B] outline-none"
          />
        </div>
      </div>
    </div>
  );
}