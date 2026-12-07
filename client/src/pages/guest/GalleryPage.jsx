import { useState, useEffect } from 'react';
import { fetchAllRooms } from '../../services/roomService';

const FALLBACK_GALLERY = [
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80', label: 'Evening Lawn & Exterior' },
  { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80', label: 'Spacious AC Family Suite' },
  { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80', label: 'Comfortable Bedding & Interiors' },
  { url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80', label: 'Landscaped Garden Sit-Out' },
];

export default function GalleryPage() {
  const [images, setImages] = useState(FALLBACK_GALLERY);

  useEffect(() => {
    fetchAllRooms()
      .then((rooms) => {
        const uploaded = rooms.flatMap((r) => (r.images || []).map((url) => ({ url, label: r.name })));
        if (uploaded.length > 0) setImages(uploaded);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 space-y-10">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Visual Tour</p>
        <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">Property & Lawn Gallery</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <div key={i} className="bg-white border border-[#E6DFD3] overflow-hidden">
            <img src={img.url} alt={img.label} className="h-64 w-full object-cover hover:scale-105 transition duration-500" />
            <p className="p-3 text-xs uppercase tracking-wider text-[#525B56]">{img.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}