import { MessageCircle } from 'lucide-react';
import { RESORT_CONFIG } from '../../config/resortConfig';
import { useBooking } from '../../context/BookingContext';

export default function WhatsAppButton() {
  const { bookingDraft } = useBooking();
  const roomLabel = bookingDraft.selectedRoom?.name
    ? ` (${bookingDraft.selectedRoom.name})`
    : ' (AC / Non-AC)';

  const msg = encodeURIComponent(
    `Namaste Rehoboth Resort! I'd like to inquire about ${bookingDraft.roomsBooked} room(s)${roomLabel} from ${bookingDraft.checkIn} to ${bookingDraft.checkOut} for ${bookingDraft.adults} adults.`
  );

  return (
    <a
      href={`https://wa.me/${RESORT_CONFIG.phoneRaw}?text=${msg}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#1B3B2B] px-4 py-3 text-sm font-medium text-[#FAF8F4] shadow-xl border border-[#D99B43]/40 hover:bg-[#12281D] transition"
    >
      <MessageCircle className="h-5 w-5 text-[#D99B43]" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}