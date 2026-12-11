import { updateReservationStatus } from '../../services/adminService';
import { formatINR } from '../../utils/priceCalculator';

export default function FrontDeskBoard({ arrivals = [], onRefresh }) {
  const handleAction = async (id, payload) => {
    await updateReservationStatus(id, payload);
    onRefresh();
  };

  return (
    <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">
        Today&apos;s Arrivals (11:00 AM Check-In)
      </h3>
      {arrivals.length === 0 ? (
        <p className="text-sm text-[#525B56]">No scheduled arrivals for today.</p>
      ) : (
        <div className="space-y-3">
          {arrivals.map((b) => {
            const isNonAc = /non-ac/i.test(b.room?.name || '');
            return (
              <div
                key={b._id}
                className="flex flex-wrap items-center justify-between gap-4 border border-[#E6DFD3] p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">
                      {b.guestName} ({b.bookingCode})
                    </p>
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                        isNonAc
                          ? 'bg-[#F2EDE4] text-[#525B56] border border-[#D5CEC2]'
                          : 'bg-[#1B3B2B]/10 text-[#1B3B2B]'
                      }`}
                    >
                      {isNonAc ? 'Non-AC' : 'AC'}
                    </span>
                  </div>
                  <p className="text-xs text-[#525B56] mt-0.5">
                    {b.roomsBooked} Room(s) • {b.adults} Adults • Balance Due:{' '}
                    {formatINR(b.balanceDue)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {b.bookingStatus === 'confirmed' && (
                    <button
                      onClick={() => handleAction(b._id, { bookingStatus: 'checked-in' })}
                      className="bg-[#1B3B2B] text-white px-3 py-1.5 text-xs uppercase tracking-wider"
                    >
                      Mark Checked-In
                    </button>
                  )}
                  {b.balanceDue > 0 && (
                    <button
                      onClick={() => handleAction(b._id, { collectFullBalance: true })}
                      className="bg-[#C67D3B] text-white px-3 py-1.5 text-xs uppercase tracking-wider"
                    >
                      Collect {formatINR(b.balanceDue)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}