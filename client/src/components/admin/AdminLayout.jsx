import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarOff,
  BedDouble,
  FileSpreadsheet,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const { adminUser, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { to: '/admin/dashboard', label: 'Front Desk & Kitchen', icon: LayoutDashboard },
    { to: '/admin/bookings', label: 'All Bookings', icon: CalendarCheck },
    { to: '/admin/calendar', label: 'Date Blocker', icon: CalendarOff },
    { to: '/admin/rooms', label: 'Rooms & Seasonal Rates', icon: BedDouble },
    { to: '/admin/reports', label: 'Revenue Export', icon: FileSpreadsheet },
  ];

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F5F2EB]">
      <aside className="w-full lg:w-64 lg:min-h-screen bg-[#1B3B2B] text-[#FAF8F4] flex flex-col justify-between p-4 sm:px-6 lg:p-6 sticky top-0 z-40 shrink-0">
        <div>
          <div className="flex items-center justify-between lg:block lg:border-b lg:border-[#FAF8F4]/15 lg:pb-4">
            <Link
              to="/admin/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block"
            >
              <span className="font-serif-editorial text-xl sm:text-2xl tracking-wider">
                REHOBOTH DESK
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[#D99B43]">
                {adminUser?.name} ({adminUser?.role})
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin navigation"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded text-[#FAF8F4] hover:bg-[#12281D] transition"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          <nav
            className={`${
              mobileMenuOpen ? 'block' : 'hidden'
            } lg:block mt-4 lg:mt-6 pt-4 lg:pt-0 border-t border-[#FAF8F4]/15 lg:border-0 space-y-1.5`}
          >
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-wider transition ${
                    isActive
                      ? 'bg-[#C67D3B] text-white'
                      : 'text-[#FAF8F4]/80 hover:bg-[#12281D]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" /> {label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="lg:hidden w-full mt-3 pt-3 border-t border-[#FAF8F4]/15 flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-wider text-[#D99B43] hover:bg-[#12281D] transition"
            >
              <LogOut className="h-4 w-4 shrink-0" /> Sign Out
            </button>
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="hidden lg:flex mt-8 items-center gap-2 text-xs uppercase tracking-wider text-[#D99B43] hover:underline"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-10 overflow-y-auto">{children}</main>
    </div>
  );
}