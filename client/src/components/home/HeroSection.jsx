import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { getTodayInputDate } from '../../utils/dateHelpers';

export default function HeroSection() {
  const navigate = useNavigate();
  const { bookingDraft, updateDraft } = useBooking();

  const handleSearch = (e) => {
    e.preventDefault();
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
          Nestled on Main Road near Chivla Beach and Sindhudurg Fort—spacious AC rooms for families and groups up to 20+ guests, illuminated garden evenings, and home-cooked Malvani feasts.
        </p>
      </div>

      {/* Araqila-inspired Individual vs Group Reservation Bar */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-3 sm:px-4 pb-10">
        <div className="bg-[#FAF8F4] text-[#1F2421] p-4 sm:p-7 shadow-2xl border-t-4 border-[#C67D3B] overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 mb-5 border-b border-[#E6DFD3] pb-4 sm:pb-3">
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
                  className={`px-2 sm:px-4 py-2 sm:py-1.5 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-center leading-tight transition ${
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

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
                Check-In (11:00 AM) *
              </label>
              <input
                type="date"
                required
                min={getTodayInputDate()}
                value={bookingDraft.checkIn}
                onChange={(e) => updateDraft({ checkIn: e.target.value })}
                className="w-full border border-[#D5CEC2] bg-white px-3 py-2.5 text-sm focus:border-[#1B3B2B] outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">
                Check-Out (10:00 AM) *
              </label>
              <input
                type="date"
                required
                min={bookingDraft.checkIn}
                value={bookingDraft.checkOut}
                onChange={(e) => updateDraft({ checkOut: e.target.value })}
                className="w-full border border-[#D5CEC2] bg-white px-3 py-2.5 text-sm focus:border-[#1B3B2B] outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">Rooms</label>
                <select
                  value={bookingDraft.roomsBooked}
                  onChange={(e) => updateDraft({ roomsBooked: Number(e.target.value) })}
                  className="w-full border border-[#D5CEC2] bg-white px-2.5 py-2.5 text-sm"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} {n === 4 ? '(Full Resort)' : 'Room'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#525B56] mb-1">Adults</label>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={bookingDraft.adults}
                  onChange={(e) => updateDraft({ adults: Number(e.target.value) })}
                  className="w-full border border-[#D5CEC2] bg-white px-2.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#C67D3B] py-3 text-xs uppercase tracking-[0.2em] font-semibold text-white hover:bg-[#1B3B2B] transition"
            >
              Check Availability
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}