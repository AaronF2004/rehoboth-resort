import { Link } from 'react-router-dom';
import { RESORT_CONFIG } from '../../config/resortConfig';

export default function DinePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Dine at Rehoboth</p>
        <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl text-[#1B3B2B]">
          Authentic Home-Style Malvani Kitchen
        </h1>
        <p className="mt-4 text-[#525B56] leading-relaxed">
          Every meal at Rehoboth Resort is cooked fresh in-house using coastal spices, local catch, and traditional Sindhudurg recipes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="group bg-white border border-[#E6DFD3] overflow-hidden flex flex-col">
          <div className="h-56 w-full overflow-hidden">
            <img
              src="/images/malvani-nonveg.jpg"
              alt="Coastal Non-Veg Specialities"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="p-8 space-y-3">
            <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Coastal Non-Veg Specialities</h3>
            <p className="text-sm text-[#525B56] leading-relaxed">
              Surmai & Pomfret fry, Malvani chicken curry, kombdi vade, prawns masala, and chilled kokum solkadhi served hot after your beach excursions.
            </p>
          </div>
        </div>

        <div className="group bg-white border border-[#E6DFD3] overflow-hidden flex flex-col">
          <div className="h-56 w-full overflow-hidden">
            <img
              src="/images/malvani-veg.jpg"
              alt="Wholesome Homestyle Veg"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="p-8 space-y-3">
            <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Wholesome Homestyle Veg</h3>
            <p className="text-sm text-[#525B56] leading-relaxed">
              Comforting dal-rice, seasonal Konkan vegetable preparations, chapatis, poha/upma breakfasts, and evening tea on the lawn.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#1B3B2B] text-[#FAF8F4] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-serif-editorial text-2xl">Advance Meal Request Protocol</h4>
          <p className="text-sm text-[#FAF8F4]/80 mt-1">
            To ensure fresh ingredients, please request meals during checkout or message our kitchen desk at {RESORT_CONFIG.phoneDisplay}.
          </p>
        </div>
        <Link
          to="/stay"
          className="shrink-0 bg-[#D99B43] text-[#12281D] px-6 py-3 text-xs uppercase tracking-widest font-semibold"
        >
          Book Stay & Meals
        </Link>
      </div>
    </div>
  );
}