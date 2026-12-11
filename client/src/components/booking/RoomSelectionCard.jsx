import { Users, Check } from 'lucide-react';
import { formatINR } from '../../utils/priceCalculator';

export default function RoomSelectionCard({ room, roomsRequested, onSelect }) {
  const canBook = room.availableUnits >= roomsRequested;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E6DFD3] overflow-hidden shadow-sm">
      <div className="lg:col-span-5">
        <img
          src={
            room.images?.[0] ||
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
          }
          alt={room.name}
          className="h-64 lg:h-full w-full object-cover"
        />
      </div>

      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs uppercase tracking-widest text-[#C67D3B]">{room.tagline}</span>
            <span
              className={`px-3 py-1 text-xs font-medium ${
                canBook ? 'bg-[#1B3B2B]/10 text-[#1B3B2B]' : 'bg-red-100 text-red-700'
              }`}
            >
              {room.availableUnits > 0
                ? `${room.availableUnits} of ${room.totalUnits} Rooms Left`
                : 'Sold Out'}
            </span>
          </div>

          <h3 className="mt-2 font-serif-editorial text-3xl text-[#1B3B2B]">{room.name}</h3>
          <p className="mt-3 text-sm text-[#525B56] leading-relaxed">{room.description}</p>

          <div className="mt-4 flex items-center gap-4 text-xs text-[#1F2421]">
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#C67D3B]" /> Up to {room.maxAdults} Adults +{' '}
              {room.maxExtraBeds} Extra Beds per room
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#525B56]">
            {room.amenities?.map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#1B3B2B]" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E6DFD3] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#525B56]">
              Total for {room.fare?.nights || 1} Night(s) • {roomsRequested} Room(s)
            </p>
            <p className="font-serif-editorial text-3xl text-[#1B3B2B]">
              {formatINR(room.fare?.totalAmount || room.pricePerNight)}
            </p>
            {room.fare?.groupDiscount > 0 && (
              <p className="text-xs text-[#1B3B2B]">
                Includes 8% Group Stay Savings (-{formatINR(room.fare.groupDiscount)})
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={!canBook}
            onClick={() => onSelect(room)}
            className="bg-[#1B3B2B] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#C67D3B] disabled:opacity-40 transition"
          >
            {canBook ? 'Reserve Now' : 'Insufficient Rooms'}
          </button>
        </div>
      </div>
    </div>
  );
}