import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarCheck, CalendarOff, BedDouble, FileSpreadsheet, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const { adminUser, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: '/admin/dashboard', label: 'Front Desk & Kitchen', icon: LayoutDashboard },
    { to: '/admin/bookings', label: 'All Bookings', icon: CalendarCheck },
    { to: '/admin/calendar', label: 'Date Blocker', icon: CalendarOff },
    { to: '/admin/rooms', label: 'Rooms & Seasonal Rates', icon: BedDouble },
    { to: '/admin/reports', label: 'Revenue Export', icon: FileSpreadsheet },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F5F2EB]">
      <aside className="w-full lg:w-64 bg-[#1B3B2B] text-[#FAF8F4] flex flex-col justify-between p-6">
        <div>
          <Link to="/admin/dashboard" className="block border-b border-[#FAF8F4]/15 pb-4">
            <span className="font-serif-editorial text-2xl tracking-wider">REHOBOTH DESK</span>
            <span className="block text-[10px] uppercase tracking-widest text-[#D99B43]">
              {adminUser?.name} ({adminUser?.role})
            </span>
          </Link>

          <nav className="mt-6 space-y-1.5">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-wider transition ${
                    isActive ? 'bg-[#C67D3B] text-white' : 'text-[#FAF8F4]/80 hover:bg-[#12281D]'
                  }`
                }
              >
                <Icon className="h-4 w-4" /> {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider text-[#D99B43] hover:underline"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </aside>

      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">{children}</main>
    </div>
  );
}