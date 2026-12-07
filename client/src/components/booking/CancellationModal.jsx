import { formatReadableDate } from '../../utils/dateHelpers';

export default function CancellationModal({ booking, onConfirm, onClose, loading }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-w-md w-full bg-[#FAF8F4] border border-[#E6DFD3] p-6 space-y-4">
        <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Cancel Reservation?</h3>
        <p className="text-sm text-[#525B56]">
          You are about to cancel booking <strong>{booking.bookingCode}</strong>.
        </p>
        <div className="bg-red-50 border-l-4 border-red-600 p-3 text-sm text-red-700 font-semibold">
          Cancelled Dates: {formatReadableDate(booking.checkIn)} – {formatReadableDate(booking.checkOut)}
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs uppercase tracking-wider border border-[#D5CEC2]"
          >
            Keep Stay
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="px-5 py-2 text-xs uppercase tracking-wider bg-red-700 text-white hover:bg-red-800"
          >
            {loading ? 'Cancelling...' : 'Confirm Cancellation'}
          </button>
        </div>
      </div>
    </div>
  );
}