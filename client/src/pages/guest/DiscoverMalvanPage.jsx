import { MALVAN_ATTRACTIONS } from '../../constants/malvanAttractions';
import { RESORT_CONFIG } from '../../config/resortConfig';

export default function DiscoverMalvanPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Discover Sindhudurg</p>
        <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
          Beaches, Sea Forts & Coastal Trails
        </h1>
        <p className="mt-4 text-[#525B56]">
          Located on Main Road near Santacruz Chapel & Redkar Hospital, Rehoboth Resort gives effortless access to Malvan’s top sights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MALVAN_ATTRACTIONS.map((item) => (
          <div key={item.name} className="bg-white border border-[#E6DFD3] p-6 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C67D3B]">
              {item.category} • {item.distance}
            </span>
            <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">{item.name}</h3>
            <p className="text-sm text-[#525B56] leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#F2EDE4] p-8 text-center space-y-4">
        <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Need Local Cab, Auto, or Scuba Assistance?</h3>
        <p className="text-sm text-[#525B56]">
          Our front desk helps arrange Tarkarli water sports, Sindhudurg boat timings, and local vehicle rentals.
        </p>
        <a
          href={RESORT_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block bg-[#1B3B2B] text-[#FAF8F4] px-7 py-3 text-xs uppercase tracking-widest"
        >
          View Resort Pin on Google Maps
        </a>
      </div>
    </div>
  );
}