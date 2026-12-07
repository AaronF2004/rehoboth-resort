const PHOTOS = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80',
];

export default function SocialGalleryGrid() {
  return (
    <section className="bg-[#F2EDE4] py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Glimpses of Rehoboth</p>
        <h2 className="mt-2 font-serif-editorial text-4xl text-[#1B3B2B]">Moments Across the Property</h2>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PHOTOS.map((src, idx) => (
            <div key={idx} className="overflow-hidden aspect-square">
              <img
                src={src}
                alt={`Rehoboth Resort Malvan ${idx + 1}`}
                className="h-full w-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}