import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Printer, MapPin } from 'lucide-react';
import { getBookingVoucher } from '../../services/bookingService';
import { formatReadableDate } from '../../utils/dateHelpers';
import { formatINR } from '../../utils/priceCalculator';
import { RESORT_CONFIG } from '../../config/resortConfig';
import PageLoader from '../../components/common/PageLoader';

export default function VoucherPage() {
  const { code } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    getBookingVoucher(code).then(setBooking).catch(() => {});
  }, [code]);

  if (!booking) return <PageLoader label="Loading your confirmation voucher..." />;

  const isCancelled = booking.bookingStatus === 'cancelled';

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="bg-white border border-[#E6DFD3] shadow-lg overflow-hidden">
        <div className="bg-[#1B3B2B] text-[#FAF8F4] p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#D99B43]">Official Stay Voucher</p>
            <h1 className="mt-1 font-serif-editorial text-3xl">Rehoboth Resort, Malvan</h1>
          </div>
          <span
            className={`px-4 py-1.5 text-xs uppercase tracking-widest font-semibold ${
              isCancelled ? 'bg-red-600 text-white' : 'bg-[#D99B43] text-[#12281D]'
            }`}
          >
            {booking.bookingStatus}
          </span>
        </div>

        <div className="p-8 space-y-6 text-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-[#E6DFD3] pb-6">
            <div>
              <span className="text-xs text-[#525B56] uppercase">Booking ID</span>
              <p className="font-semibold text-base text-[#1B3B2B]">{booking.bookingCode}</p>
            </div>
            <div>
              <span className="text-xs text-[#525B56] uppercase">Guest Name</span>
              <p className="font-medium">{booking.guestName}</p>
            </div>
            <div>
              <span className="text-xs text-[#525B56] uppercase">Contact</span>
              <p>{booking.guestPhone}</p>
            </div>
            <div>
              <span className="text-xs text-[#525B56] uppercase">Check-In (11:00 AM)</span>
              <p className={`font-medium ${isCancelled ? 'text-red-600 line-through' : ''}`}>
                {formatReadableDate(booking.checkIn)}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#525B56] uppercase">Check-Out (10:00 AM)</span>
              <p className={`font-medium ${isCancelled ? 'text-red-600 line-through' : ''}`}>
                {formatReadableDate(booking.checkOut)}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#525B56] uppercase">Accommodation</span>
              <p className="font-medium text-[#1B3B2B]">
                {booking.room?.name || 'Deluxe Garden-View Room'}
              </p>
              <p className="text-xs text-[#525B56]">
                {booking.roomsBooked} Room(s) • {booking.adults} Adults
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 bg-[#FAF8F4] p-4 border border-[#E6DFD3]">
            <div>
              <span className="text-xs text-[#525B56]">Total Tariff</span>
              <p className="font-semibold text-base">{formatINR(booking.totalAmount)}</p>
            </div>
            <div>
              <span className="text-xs text-[#525B56]">Paid Online</span>
              <p className="font-semibold text-base text-[#1B3B2B]">{formatINR(booking.amountPaid)}</p>
            </div>
            <div>
              <span className="text-xs text-[#525B56]">Balance at Resort</span>
              <p className="font-semibold text-base text-[#C67D3B]">{formatINR(booking.balanceDue)}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <a
              href={RESORT_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#1B3B2B] underline"
            >
              <MapPin className="h-4 w-4 text-[#C67D3B]" /> Get Directions (Main Road, Malvan)
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-[#1B3B2B] text-[#FAF8F4] px-5 py-2.5 text-xs uppercase tracking-widest"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}