export default function AuditLogViewer({ bookings = [] }) {
  return (
    <div className="bg-white border border-[#E6DFD3] p-6 space-y-3">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Recent Reservation Activity</h3>
      {bookings.slice(0, 8).map((b) => (
        <div key={b._id} className="text-xs border-b border-[#E6DFD3] pb-2 flex justify-between">
          <span><strong>{b.bookingCode}</strong> — {b.guestName} ({b.source})</span>
          <span className="uppercase text-[#C67D3B]">{b.bookingStatus}</span>
        </div>
      ))}
    </div>
  );
}