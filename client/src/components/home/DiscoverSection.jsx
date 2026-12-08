import { MALVAN_ATTRACTIONS } from '../../constants/malvanAttractions';

export default function DiscoverSection() {
  return (
    <section className="bg-[#1B3B2B] py-20 px-6 text-[#FAF8F4]">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#D99B43]">
          DISCOVER SINDHUDURG
        </p>
        <h2 className="mt-3 font-serif-editorial text-4xl md:text-5xl text-white">
          Every Path Leads to the Coast
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base text-white/80 leading-relaxed">
          Positioned minutes from Malvan Bus Depot and Jetty, Rehoboth Resort puts Sindhudurg’s
          historic sea forts, coral scuba reefs, and quiet beaches right at your doorstep.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MALVAN_ATTRACTIONS.map((item) => (
            <div
              key={item.id}
              className="group border border-white/15 bg-[#153022] overflow-hidden flex flex-col transition hover:border-[#D99B43]/60"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D99B43]">
                    {item.category} • {item.distance}
                  </p>
                  <h3 className="mt-2 font-serif-editorial text-2xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}