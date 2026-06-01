import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown, LogOut, Menu, User, X, BarChart3, Library } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Avatar } from '@/components/ui/FormElements';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils';

const NAV_LINKS = [
  { to: '/discover', label: 'Discover' },
  { to: '/shelf',    label: 'My Shelf' },
  { to: '/stats',    label: 'Stats'    },
];

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  function handleLogout() {
    logout();
    showToast('Signed out successfully', 'info');
    navigate('/');
    setDropdownOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-mauve-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-semibold text-rose-600
                       hover:text-rose-800 transition-colors"
          >
            <BookOpen size={22} className="text-rose-600" />
            HeartShelf
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-rose-600 bg-rose-50'
                    : 'text-rose-700 hover:text-rose-600 hover:bg-rose-50',
                )}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((p) => !p)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl
                             hover:bg-rose-50 transition-colors"
                >
                  <Avatar name={user.name} avatarUrl={user.avatarUrl} size="sm" />
                  <span className="text-sm font-medium text-rose-800 max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown
                    size={14}
                    className={cn('text-rose-400 transition-transform', dropdownOpen && 'rotate-180')}
                  />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl
                                    border border-mauve-200 shadow-card-hover z-20 overflow-hidden">
                      <div className="px-4 py-3 border-b border-mauve-100">
                        <p className="text-xs text-rose-400 font-medium">Signed in as</p>
                        <p className="text-sm font-semibold text-rose-900 truncate">{user.email}</p>
                      </div>
                      <div className="py-1.5">
                        {[
                          { icon: <User size={15} />,      label: 'Profile',  to: '/profile' },
                          { icon: <Library size={15} />,   label: 'My Shelf', to: '/shelf'   },
                          { icon: <BarChart3 size={15} />, label: 'Stats',    to: '/stats'   },
                        ].map(({ icon, label, to }) => (
                          <button
                            key={to}
                            onClick={() => { navigate(to); setDropdownOpen(false); }}
                            className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm
                                       text-rose-800 hover:bg-rose-50 transition-colors"
                          >
                            {icon}{label}
                          </button>
                        ))}
                        <div className="my-1 border-t border-mauve-100" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm
                                     text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={15} /> Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button size="sm" onClick={() => navigate('/register')}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
            onClick={() => setMobileOpen((p) => !p)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-mauve-200 animate-fade-in">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => cn(
                    'px-4 py-2.5 rounded-lg text-sm font-medium',
                    isActive ? 'text-rose-600 bg-rose-50' : 'text-rose-700',
                  )}
                >
                  {label}
                </NavLink>
              ))}
              <div className="mt-2 pt-2 border-t border-mauve-100 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-2.5 text-sm font-medium text-rose-700"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => { handleLogout(); setMobileOpen(false); }}
                      className="px-4 py-2.5 text-sm font-medium text-red-600 text-left"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" fullWidth onClick={() => { navigate('/login'); setMobileOpen(false); }}>
                      Sign In
                    </Button>
                    <Button fullWidth onClick={() => { navigate('/register'); setMobileOpen(false); }}>
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
