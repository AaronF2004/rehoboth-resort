import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { RESORT_CONFIG } from '../../config/resortConfig';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: '/stay', label: 'Stay' },
    { to: '/dine', label: 'Dine' },
    { to: '/discover', label: 'Discover' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/manage-booking', label: 'My Booking' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E6DFD3]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-[#1B3B2B] p-1"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <a
            href={`tel:${RESORT_CONFIG.phoneRaw}`}
            className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-[#525B56] hover:text-[#1B3B2B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C67D3B]" />
            {RESORT_CONFIG.phoneDisplay}
          </a>
        </div>

        <Link to="/" className="text-center">
          <span className="block font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-wider text-[#1B3B2B]">
            REHOBOTH
          </span>
          <span className="block text-[10px] tracking-[0.35em] uppercase text-[#C67D3B]">
            Resort • Malvan
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#1F2421]">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'text-[#C67D3B] font-semibold' : 'hover:text-[#C67D3B] transition'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/stay"
            className="rounded-none bg-[#1B3B2B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#C67D3B] transition"
          >
            Book Now
          </Link>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E6DFD3] bg-[#FAF8F4] px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block text-sm uppercase tracking-[0.2em] text-[#1B3B2B] py-1"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${RESORT_CONFIG.phoneRaw}`}
            className="flex items-center gap-2 pt-3 border-t border-[#E6DFD3] text-sm text-[#C67D3B]"
          >
            <Phone className="h-4 w-4" /> Call Desk: {RESORT_CONFIG.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}