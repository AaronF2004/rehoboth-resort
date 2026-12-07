import { Link } from 'react-router-dom';

export default function StoryIntro() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Welcome to Rehoboth Resort</p>
      <h2 className="mt-4 font-serif-editorial text-3xl sm:text-5xl text-[#1B3B2B] leading-snug">
        Where Unhurried Coastal Living Meets Warm Konkan Hospitality
      </h2>
      <p className="mt-6 text-base text-[#525B56] leading-relaxed">
        Tucked conveniently along Malvan’s Main Road yet wrapped in a tranquil garden lawn that glows softly after dusk, Rehoboth Resort is built for travelers who value space, cleanliness, and genuine care. Whether you are a family exploring Sindhudurg Fort or a group of twenty gathering for a coastal reunion, every stay feels like coming home.
      </p>
      <div className="mt-8">
        <Link
          to="/stay"
          className="inline-block border border-[#1B3B2B] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF8F4] transition"
        >
          Explore Rehoboth
        </Link>
      </div>
    </section>
  );
}