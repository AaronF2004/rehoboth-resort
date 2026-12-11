import { formatINR } from '../../utils/priceCalculator';
import { formatReadableDate } from '../../utils/dateHelpers';

export default function FareBreakdownCard({ draft, room, payFull }) {
  const fare = room?.fare || {
    nights: 1,
    roomSubtotal: room?.pricePerNight || 0,
    extraBedTotal: 0,
    groupDiscount: 0,
    totalAmount: room?.pricePerNight || 0,
  };
  const payableNow = payFull ? fare.totalAmount : Math.round(fare.totalAmount * 0.4);

  return (
    <div className="bg-[#F2EDE4] border border-[#E6DFD3] p-6 space-y-4">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Stay Summary</h3>
      <div className="text-sm space-y-2 border-b border-[#D5CEC2] pb-4">
        <p className="flex justify-between">
          <span className="text-[#525B56]">Room Type</span>
          <span className="font-medium text-right">{room?.name}</span>
        </p>
        <p className="flex justify-between">
          <span className="text-[#525B56]">Check-In (11:00 AM)</span>
          <span>{formatReadableDate(draft.checkIn)}</span>
        </p>
        <p className="flex justify-between">
          <span className="text-[#525B56]">Check-Out (10:00 AM)</span>
          <span>{formatReadableDate(draft.checkOut)}</span>
        </p>
        <p className="flex justify-between">
          <span className="text-[#525B56]">Units & Guests</span>
          <span>
            {draft.roomsBooked} Room(s) • {draft.adults} Adults
          </span>
        </p>
      </div>

      <div className="text-sm space-y-2 border-b border-[#D5CEC2] pb-4">
        <p className="flex justify-between">
          <span>
            Room Tariff ({fare.nights} {fare.nights === 1 ? 'Night' : 'Nights'})
          </span>
          <span>{formatINR(fare.roomSubtotal)}</span>
        </p>
        {fare.extraBedTotal > 0 && (
          <p className="flex justify-between">
            <span>Extra Mattresses ({draft.extraBeds})</span>
            <span>{formatINR(fare.extraBedTotal)}</span>
          </p>
        )}
        {fare.groupDiscount > 0 && (
          <p className="flex justify-between text-[#1B3B2B]">
            <span>Group Stay Privilege (8% Off)</span>
            <span>-{formatINR(fare.groupDiscount)}</span>
          </p>
        )}
      </div>

      <div className="space-y-1">
        <p className="flex justify-between font-semibold text-base text-[#1B3B2B]">
          <span>Total Stay Tariff</span>
          <span>{formatINR(fare.totalAmount)}</span>
        </p>
        <p className="flex justify-between text-sm text-[#C67D3B] font-medium">
          <span>Payable Online Now ({payFull ? '100%' : '40% Advance'})</span>
          <span>{formatINR(payableNow)}</span>
        </p>
        {!payFull && (
          <p className="flex justify-between text-xs text-[#525B56]">
            <span>Balance at Resort Check-In</span>
            <span>{formatINR(fare.totalAmount - payableNow)}</span>
          </p>
        )}
      </div>
    </div>
  );
}