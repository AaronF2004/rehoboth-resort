import { Link } from 'react-router-dom';
import { MALVAN_ATTRACTIONS } from '../../constants/malvanAttractions';

export default function DiscoverSection() {
  return (
    <section className="bg-[#1B3B2B] text-[#FAF8F4] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D99B43]">Discover Sindhudurg</p>
          <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl">
            Every Path Leads to the Coast
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FAF8F4]/80 leading-relaxed">
            Positioned minutes from Malvan Bus Depot and Jetty, Rehoboth Resort puts Sindhudurg’s historic sea forts, coral scuba reefs, and quiet beaches right at your doorstep.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {MALVAN_ATTRACTIONS.map((place) => (
            <div key={place.name} className="border border-[#FAF8F4]/15 bg-[#12281D]/70 p-6">
              <span className="text-[11px] uppercase tracking-widest text-[#D99B43]">
                {place.category} • {place.distance}
              </span>
              <h3 className="mt-2 font-serif-editorial text-2xl">{place.name}</h3>
              <p className="mt-2 text-sm text-[#FAF8F4]/75 leading-relaxed">{place.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/discover"
            className="inline-block border border-[#D99B43] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#D99B43] hover:bg-[#D99B43] hover:text-[#12281D] transition"
          >
            Explore Malvan Map
          </Link>
        </div>
      </div>
    </section>
  );
}