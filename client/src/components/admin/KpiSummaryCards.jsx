import { formatINR } from '../../utils/priceCalculator';

export default function KpiSummaryCards({ stats }) {
  const cards = [
    { label: "Today's 11 AM Arrivals", value: stats?.todayArrivalsCount ?? 0 },
    { label: 'Active Rooms Occupied', value: `${stats?.inHouseRoomsCount ?? 0} / 4` },
    { label: 'Collected Revenue', value: formatINR(stats?.totalRevenue ?? 0) },
    { label: 'Pending Balance at Desk', value: formatINR(stats?.pendingBalances ?? 0) },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((c) => (
        <div key={c.label} className="bg-white border border-[#E6DFD3] p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wider text-[#525B56]">{c.label}</p>
          <p className="mt-2 font-serif-editorial text-3xl text-[#1B3B2B]">{c.value}</p>
        </div>
      ))}
    </div>
  );
}