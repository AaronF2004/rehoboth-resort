const DINING_OFFERINGS = [
  {
    id: 'non-veg',
    title: 'Coastal Non-Veg Specialities',
    description:
      'Surmai & Pomfret fry, Malvani chicken curry, kombdi vade, prawns masala, and chilled kokum solkadhi served hot after your beach excursions.',
    image: '/images/malvani-nonveg.jpg',
  },
  {
    id: 'veg',
    title: 'Wholesome Homestyle Veg',
    description:
      'Comforting dal-rice, seasonal Konkan vegetable preparations, chapatis, poha/upma breakfasts, and evening tea on the lawn.',
    image: '/images/malvani-veg.jpg',
  },
];

export default function DineSection() {
  return (
    <section className="bg-[#FAF8F4] py-20 px-6 text-[#1B3B2B]">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#D99B43]">
          DINE AT REHOBOTH
        </p>
        <h2 className="mt-3 font-serif-editorial text-4xl md:text-5xl text-[#1B3B2B]">
          Authentic Home-Style Malvani Kitchen
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-[#1B3B2B]/75 leading-relaxed">
          Every meal at Rehoboth Resort is cooked fresh in-house using coastal spices, local catch,
          and traditional Sindhudurg recipes.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {DINING_OFFERINGS.map((item) => (
            <div
              key={item.id}
              className="group border border-[#1B3B2B]/15 bg-white overflow-hidden flex flex-col transition hover:border-[#D99B43]"
            >
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-8 flex-1">
                <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#1B3B2B]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}