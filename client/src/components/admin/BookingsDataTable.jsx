import { formatReadableDate } from '../../utils/dateHelpers';
import { formatINR } from '../../utils/priceCalculator';
import { updateReservationStatus } from '../../services/adminService';

export default function BookingsDataTable({ bookings = [], onRefresh }) {
  const handleStatusChange = async (id, bookingStatus) => {
    await updateReservationStatus(id, { bookingStatus });
    onRefresh();
  };

  const getRoomBadge = (roomName = '') => {
    const isNonAc = /non-ac/i.test(roomName);
    return (
      <span
        className={`inline-block mt-1 px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
          isNonAc
            ? 'bg-[#F2EDE4] text-[#525B56] border border-[#D5CEC2]'
            : 'bg-[#1B3B2B]/10 text-[#1B3B2B]'
        }`}
      >
        {isNonAc ? 'Non-AC Room' : 'AC Room'}
      </span>
    );
  };

  return (
    <div className="bg-white border border-[#E6DFD3] overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#1B3B2B] text-[#FAF8F4] text-xs uppercase tracking-wider">
          <tr>
            <th className="p-3">Code / Source</th>
            <th className="p-3">Guest</th>
            <th className="p-3">Dates</th>
            <th className="p-3">Room &amp; Units</th>
            <th className="p-3">Tariff / Due</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E6DFD3]">
          {bookings.map((b) => (
            <tr key={b._id}>
              <td className="p-3">
                <p className="font-semibold text-[#1B3B2B]">{b.bookingCode}</p>
                <span className="text-[11px] uppercase text-[#525B56]">{b.source}</span>
              </td>
              <td className="p-3">
                <p className="font-medium">{b.guestName}</p>
                <p className="text-xs text-[#525B56]">{b.guestPhone}</p>
              </td>
              <td className="p-3 text-xs">
                {formatReadableDate(b.checkIn)} → {formatReadableDate(b.checkOut)}
              </td>
              <td className="p-3 text-xs">
                <p className="font-medium text-[#1F2421]">
                  {b.roomsBooked} Rm ({b.adults} Ad)
                </p>
                {getRoomBadge(b.room?.name)}
              </td>
              <td className="p-3 text-xs">
                <p>{formatINR(b.totalAmount)}</p>
                <p className="text-[#C67D3B]">Due: {formatINR(b.balanceDue)}</p>
              </td>
              <td className="p-3">
                <select
                  value={b.bookingStatus}
                  onChange={(e) => handleStatusChange(b._id, e.target.value)}
                  className="border border-[#D5CEC2] px-2 py-1 text-xs"
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="checked-in">Checked-In</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}