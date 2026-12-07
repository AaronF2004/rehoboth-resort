import { Link } from 'react-router-dom';

export default function DineSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 lg:pr-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Dine</p>
          <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
            Freshly Sourced, Home-Cooked Malvani Flavours
          </h2>
          <p className="mt-5 text-[#525B56] leading-relaxed">
            From coastal fish thalis and solkadhi to comforting homestyle vegetarian meals, our kitchen prepares every dish fresh to order. Simply share your meal preferences in advance while booking or over WhatsApp so your feast is waiting when you return from the beach.
          </p>
          <Link
            to="/dine"
            className="mt-8 inline-block border border-[#1B3B2B] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF8F4] transition"
          >
            Explore Dining
          </Link>
        </div>
        <div className="order-1 lg:order-2 overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80"
            alt="Authentic Malvani Cuisine"
            className="h-[440px] w-full object-cover hover:scale-105 transition duration-700"
          />
        </div>
      </div>
    </section>
  );
}