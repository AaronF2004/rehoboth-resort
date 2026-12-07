export default function KitchenPrepSheet({ prepList = [] }) {
  return (
    <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Malvani Kitchen Advance Meal Sheet</h3>
      {prepList.length === 0 ? (
        <p className="text-sm text-[#525B56]">No advance meal requests for in-house guests today.</p>
      ) : (
        <div className="space-y-3">
          {prepList.map((b) => (
            <div key={b._id} className="bg-[#FAF8F4] border-l-4 border-[#C67D3B] p-4 text-sm">
              <p className="font-semibold text-[#1B3B2B]">
                {b.guestName} ({b.roomsBooked} Rooms • {b.adults + b.children} Guests)
              </p>
              <p className="text-xs uppercase tracking-wider text-[#C67D3B] mt-1">
                Diet: {b.mealPreference?.dietType}
              </p>
              <p className="text-xs text-[#525B56] mt-1">Notes: {b.mealPreference?.notes || 'Standard thali request'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}