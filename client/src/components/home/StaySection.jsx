import { Link } from 'react-router-dom';

export default function StaySection() {
  return (
    <section className="bg-[#F2EDE4] py-20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
            alt="Spacious Deluxe Garden-View Room at Rehoboth Resort"
            className="h-[440px] w-full object-cover hover:scale-105 transition duration-700"
          />
        </div>
        <div className="lg:pl-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Stay</p>
          <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
            Generous Space in the Embrace of Nature
          </h2>
          <p className="mt-5 text-[#525B56] leading-relaxed">
            Our four expansive garden-view family rooms—available as <strong>2 Deluxe AC Rooms (₹3,300/night)</strong> and <strong>2 Deluxe Non-AC Rooms (₹2,800/night)</strong>—are thoughtfully laid out for restful coastal nights. Book an individual room for a quiet getaway, or reserve multiple rooms together for family and group stays with private access to our landscaped lawn.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-[#1F2421]">
            <li>• 2 Deluxe AC Rooms (₹3,300)</li>
            <li>• 2 Deluxe Non-AC Rooms (₹2,800)</li>
            <li>• Extra Mattress Flexibility</li>
            <li>• On-Site Private Parking</li>
          </ul>
          <Link
            to="/stay"
            className="mt-8 inline-block bg-[#1B3B2B] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#FAF8F4] hover:bg-[#C67D3B] transition"
          >
            Explore Stays
          </Link>
        </div>
      </div>
    </section>
  );
}