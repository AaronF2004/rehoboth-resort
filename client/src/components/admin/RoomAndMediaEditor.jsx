import { useState } from 'react';
import { updateRoomDetails } from '../../services/roomService';

export default function RoomAndMediaEditor({ room, onUpdated }) {
  const [pricePerNight, setPricePerNight] = useState(room.pricePerNight);
  const [weekendPricePerNight, setWeekendPricePerNight] = useState(room.weekendPricePerNight);
  const [files, setFiles] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData();
    fd.append('pricePerNight', pricePerNight);
    fd.append('weekendPricePerNight', weekendPricePerNight);
    if (files) {
      Array.from(files).forEach((f) => fd.append('images', f));
    }
    await updateRoomDetails(room._id, fd);
    setSaving(false);
    onUpdated();
  };

  return (
    <form onSubmit={handleSave} className="bg-white border border-[#E6DFD3] p-6 space-y-4">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">{room.name}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Weekday Rate (₹)</label>
          <input type="number" value={pricePerNight} onChange={(e) => setPricePerNight(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Weekend Rate (₹)</label>
          <input type="number" value={weekendPricePerNight} onChange={(e) => setWeekendPricePerNight(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Upload New Photos</label>
          <input type="file" multiple accept="image/*" onChange={(e) => setFiles(e.target.files)} className="w-full border p-1.5 text-xs" />
        </div>
      </div>
      <button type="submit" disabled={saving} className="bg-[#1B3B2B] text-white px-6 py-2.5 text-xs uppercase tracking-wider">
        {saving ? 'Updating...' : 'Save Room Tariff & Photos'}
      </button>
    </form>
  );
}