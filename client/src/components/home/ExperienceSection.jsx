import { Link } from 'react-router-dom';

export default function ExperienceSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80"
          alt="Evening Garden Lawn at Rehoboth Resort"
          className="h-[420px] w-full object-cover"
        />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Experience</p>
        <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
          A Sanctuary of Evening Calm
        </h2>
        <p className="mt-5 text-[#525B56] leading-relaxed">
          As the coastal sun dips behind the palms, our landscaped lawn comes alive with warm evening lighting—an inviting setting for family conversations, group gatherings, and unhurried Malvan nights.
        </p>
        <Link
          to="/gallery"
          className="mt-8 inline-block border border-[#1B3B2B] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF8F4] transition"
        >
          View Property Gallery
        </Link>
      </div>
    </section>
  );
}