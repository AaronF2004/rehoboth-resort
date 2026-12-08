import { MALVAN_ATTRACTIONS } from '../../constants/malvanAttractions';

export default function DiscoverMalvanPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">
          Discover Sindhudurg
        </p>
        <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
          Beaches, Sea Forts & Coastal Trails
        </h1>
        <p className="mt-4 text-[#525B56] leading-relaxed">
          Located on Main Road near Santacruz Chapel & Redkar Hospital, Rehoboth Resort gives
          effortless access to Malvan&apos;s top sights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MALVAN_ATTRACTIONS.map((item) => (
          <div
            key={item.id}
            className="group bg-white border border-[#E6DFD3] overflow-hidden flex flex-col transition hover:border-[#C67D3B]"
          >
            <div className="h-48 w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="p-6 flex-1 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C67D3B]">
                {item.category} • {item.distance}
              </p>
              <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">
                {item.title}
              </h3>
              <p className="text-sm text-[#525B56] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}