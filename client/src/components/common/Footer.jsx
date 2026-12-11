import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import { RESORT_CONFIG } from '../../config/resortConfig';

export default function Footer() {
  return (
    <footer className="bg-[#1B3B2B] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif-editorial text-3xl tracking-wider text-[#FAF8F4]">REHOBOTH RESORT</h3>
          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#D99B43]">Malvan • Sindhudurg</p>
          <p className="mt-4 text-sm text-[#FAF8F4]/80 leading-relaxed">
            A serene coastal haven on Main Road, Malvan—offering spacious AC and Non-AC stays for families and groups, lush garden evenings, and authentic homemade Malvani hospitality.
          </p>
        </div>

        <div className="space-y-3 text-sm text-[#FAF8F4]/85">
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#D99B43] mb-4">Location & Desk</h4>
          <p className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-[#D99B43] shrink-0 mt-1" />
            <span>{RESORT_CONFIG.address}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 text-[#D99B43] shrink-0" />
            <a href={`tel:${RESORT_CONFIG.phoneRaw}`} className="hover:underline">
              {RESORT_CONFIG.phoneDisplay}
            </a>
          </p>
          <p className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#D99B43] shrink-0" />
            <span>Check-In: {RESORT_CONFIG.checkInTime} | Check-Out: {RESORT_CONFIG.checkOutTime}</span>
          </p>
          <a
            href={RESORT_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block pt-2 text-xs uppercase tracking-widest text-[#D99B43] underline"
          >
            Open in Google Maps →
          </a>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#D99B43] mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF8F4]/85">
            <li><Link to="/stay" className="hover:text-[#D99B43]">Stay & Group Bookings</Link></li>
            <li><Link to="/dine" className="hover:text-[#D99B43]">Homemade Malvani Dining</Link></li>
            <li><Link to="/discover" className="hover:text-[#D99B43]">Discover Sindhudurg & Beaches</Link></li>
            <li><Link to="/gallery" className="hover:text-[#D99B43]">Lawn & Property Gallery</Link></li>
            <li><Link to="/manage-booking" className="hover:text-[#D99B43]">View / Cancel Reservation</Link></li>
            <li><Link to="/policies" className="hover:text-[#D99B43]">Resort & Refund Policies</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#FAF8F4]/15 py-6 text-center text-xs text-[#FAF8F4]/60">
        © {new Date().getFullYear()} Rehoboth Resort, Malvan. All rights reserved.
      </div>
    </footer>
  );
}