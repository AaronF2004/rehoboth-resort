import { useRef, useState } from 'react';
import { updateRoomDetails } from '../../services/roomService';

export default function RoomAndMediaEditor({ room, onUpdated }) {
  const [pricePerNight, setPricePerNight] = useState(room.pricePerNight);
  const [weekendPricePerNight, setWeekendPricePerNight] = useState(room.weekendPricePerNight);
  const [files, setFiles] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });

    try {
      const fd = new FormData();
      fd.append('pricePerNight', pricePerNight);
      fd.append('weekendPricePerNight', weekendPricePerNight);

      if (files && files.length > 0) {
        Array.from(files).forEach((f) => fd.append('images', f));
      }

      await updateRoomDetails(room._id, fd);

      setFiles(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setStatus({ type: 'success', text: 'Room tariff and photos updated successfully.' });
      onUpdated();
    } catch (err) {
      const message =
        err.code === 'ECONNABORTED'
          ? 'Server took too long to respond. Please click Save again.'
          : err.response?.data?.message || err.message || 'Failed to update room.';
      setStatus({ type: 'error', text: message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white border border-[#E6DFD3] p-6 space-y-4">
      <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">{room.name}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="min-w-0">
          <label className="block text-xs uppercase text-[#525B56] mb-1">Weekday Rate (₹)</label>
          <input
            type="number"
            required
            value={pricePerNight}
            onChange={(e) => setPricePerNight(e.target.value)}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm outline-none focus:border-[#1B3B2B]"
          />
        </div>
        <div className="min-w-0">
          <label className="block text-xs uppercase text-[#525B56] mb-1">Weekend Rate (₹)</label>
          <input
            type="number"
            required
            value={weekendPricePerNight}
            onChange={(e) => setWeekendPricePerNight(e.target.value)}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-3 text-sm outline-none focus:border-[#1B3B2B]"
          />
        </div>
        <div className="min-w-0">
          <label className="block text-xs uppercase text-[#525B56] mb-1">Upload New Photos</label>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setFiles(e.target.files)}
            className="w-full h-[42px] border border-[#D5CEC2] bg-white px-2.5 py-[7px] text-xs text-[#1F2421] file:mr-2.5 file:border-0 file:bg-[#F2EDE4] file:px-2.5 file:py-1 file:text-xs file:text-[#1F2421] hover:file:bg-[#E6DFD3] outline-none focus:border-[#1B3B2B]"
          />
        </div>
      </div>

      {status.text && (
        <p
          className={`text-xs px-3 py-2 border ${
            status.type === 'success'
              ? 'bg-[#EDF7ED] border-[#2E7D32]/30 text-[#1B5E20]'
              : 'bg-[#FDECEA] border-[#C62828]/30 text-[#B71C1C]'
          }`}
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="bg-[#1B3B2B] text-white px-6 py-2.5 text-xs uppercase tracking-wider disabled:opacity-60"
      >
        {saving ? 'Updating...' : 'Save Room Tariff & Photos'}
      </button>
    </form>
  );
}