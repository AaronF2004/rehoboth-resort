export default function PageLoader({ label = 'Preparing your Malvan retreat...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="h-14 w-14 rounded-full border-2 border-[#C67D3B] border-t-[#1B3B2B] animate-spin" />
      <p className="mt-4 font-serif-editorial text-xl tracking-wide text-[#1B3B2B] animate-pulse-slow">
        {label}
      </p>
    </div>
  );
}