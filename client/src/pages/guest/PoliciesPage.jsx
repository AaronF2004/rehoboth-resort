import { BOOKING_POLICIES } from '../../constants/bookingPolicies';

export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 space-y-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Guest Information</p>
        <h1 className="mt-2 font-serif-editorial text-4xl text-[#1B3B2B]">Resort & Cancellation Policies</h1>
      </div>

      <div className="space-y-4">
        {BOOKING_POLICIES.map((p) => (
          <div key={p.title} className="bg-white border border-[#E6DFD3] p-6">
            <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">{p.title}</h3>
            <p className="mt-2 text-sm text-[#525B56] leading-relaxed">{p.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}