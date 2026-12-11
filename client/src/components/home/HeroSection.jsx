import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { getTodayInputDate } from '../../utils/dateHelpers';

export default function HeroSection() {
  const navigate = useNavigate();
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

  const handleSearch = (e) => {
    e.preventDefault();
    if (bookingDraft.adults === '' || Number(bookingDraft.adults) < 1) {
      updateDraft({ adults: 1 });
    }
    navigate('/stay');
  };

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-between bg-[#1B3B2B] text-[#FAF8F4] overflow-hidden">
      <img
        src="/images/unsplash-img.jpg"
        alt="Rehoboth Resort Malvan Lawn and Evening Lighting"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#12281D] via-[#12281D]/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-12 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D99B43]">
          Malvan • Coast of Sindhudurg
        </p>
        <h1 className="mt-4 font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-medium leading-tight">
          Discover Tranquility in a Serene Konkan Retreat
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-[#FAF8F4]/90 leading-relaxed">
          Nestled on Main Road near Chivla Beach and Sindhudurg Fort—spacious AC and Non-AC rooms for families and groups, illuminated garden evenings, and home-cooked Malvani feasts.
        </p>
      </div>

      {/* Unified Reservation Bar */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-3 sm:px-4 pb-10">
        <div className="bg-[#FAF8F4] text-[#1F2421] p-5 sm:p-7 shadow-2xl border-t-4 border-[#C67D3B] overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-[#E6DFD3] pb-4">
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

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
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

            <div className="sm:col-span-1">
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
                className="w-full h-[42px] border border-[#D5CEC2] bg-white px-2.5 text-sm text-center focus:border-[#1B3B2B] outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-[42px] bg-[#C67D3B] text-xs uppercase tracking-[0.18em] font-semibold text-white hover:bg-[#1B3B2B] transition"
              >
                Check Availability
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}