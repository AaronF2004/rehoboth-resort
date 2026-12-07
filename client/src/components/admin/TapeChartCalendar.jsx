import { useState } from 'react';
import { createDateBlock, deleteDateBlock } from '../../services/adminService';
import { formatReadableDate } from '../../utils/dateHelpers';

export default function TapeChartCalendar({ blockedDates = [], onRefresh }) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [unitsBlocked, setUnitsBlocked] = useState(4);
  const [reason, setReason] = useState('Offline Group Buyout');

  const handleBlock = async (e) => {
    e.preventDefault();
    await createDateBlock({ startDate, endDate, unitsBlocked, reason });
    setStartDate('');
    setEndDate('');
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleBlock} className="bg-white border border-[#E6DFD3] p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 items-end">
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Start Date</label>
          <input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full border p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">End Date</label>
          <input type="date" required value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full border p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Rooms to Block</label>
          <select value={unitsBlocked} onChange={(e) => setUnitsBlocked(Number(e.target.value))} className="w-full border p-2 text-sm">
            <option value={1}>1 Room</option>
            <option value={2}>2 Rooms</option>
            <option value={3}>3 Rooms</option>
            <option value={4}>All 4 Rooms (Full Resort)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Reason</label>
          <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border p-2 text-sm" />
        </div>
        <button type="submit" className="bg-[#1B3B2B] text-white py-2.5 text-xs uppercase tracking-wider">
          Block Dates
        </button>
      </form>

      <div className="bg-white border border-[#E6DFD3] p-6 space-y-3">
        <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Active Offline Blocks</h3>
        {blockedDates.map((blk) => (
          <div key={blk._id} className="flex items-center justify-between border p-3 text-sm">
            <span>
              <strong>{formatReadableDate(blk.startDate)} – {formatReadableDate(blk.endDate)}</strong> ({blk.unitsBlocked} rooms) — {blk.reason}
            </span>
            <button
              onClick={async () => { await deleteDateBlock(blk._id); onRefresh(); }}
              className="text-xs text-red-700 uppercase underline"
            >
              Unblock
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}