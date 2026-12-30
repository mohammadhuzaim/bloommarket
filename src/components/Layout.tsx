import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Flower2,
  Menu,
  X,
  Bell,
  LogOut,
  RotateCcw,
  User as UserIcon,
  LayoutDashboard,
  Store,
  TrendingUp,
  FileSignature,
  PackageCheck,
  Users,
  Sparkles,
  PlusCircle,
  Info,
  Moon,
  Sun,
  Languages,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { ToastContainer } from './ToastContainer';
import { getSavedLanguage, Language, saveLanguage, startLanguageObserver } from '../i18n/kannada';
import { JasmineFlowerIcon, ToranaBorder } from './FloralOrnaments';

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, state, logout, resetDemoData, markNotificationsRead } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('bloommarket_theme') === 'dark';
  });
  const [lang, setLang] = useState<Language>(() => getSavedLanguage());
  const navigate = useNavigate();

  useEffect(() => {
    saveLanguage(lang);
    return startLanguageObserver(lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('bloommarket_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('bloommarket_theme', 'light');
    }
  }, [darkMode]);

  const myNotifs = currentUser
    ? state.notifications.filter((n) => n.userId === currentUser.id).slice(0, 6)
    : [];
  const unreadCount = myNotifs.filter((n) => !n.read).length;

  const dashboardPath =
    currentUser?.role === 'farmer'
      ? '/farmer'
      : currentUser?.role === 'buyer'
      ? '/buyer'
      : currentUser?.role === 'admin'
      ? '/admin'
      : '/auth';

  const navItems = [
    { to: '/marketplace', label: 'Marketplace', icon: Store },
    { to: '/prices', label: 'Market Prices', icon: TrendingUp },
    { to: '/buyback', label: 'Buyback', icon: FileSignature },
    { to: '/orders', label: 'Orders', icon: PackageCheck },
    { to: '/aggregation', label: 'Cooperative Pool', icon: Users },
    { to: '/demand', label: 'Demand Insights', icon: Sparkles },
  ];

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-ink">
      {/* Subtle Prototype Banner */}
      <div className="no-print bg-brand-woodDark text-brand-cream text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-brand-marigold" />
            <span>
              <strong className="text-brand-goldLight">SIP Prototype Demo Mode:</strong> Sample Udupi users, indicative market prices, simulated agreements &amp; forecasts stored locally.
            </span>
          </div>
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1 text-brand-goldLight hover:text-white underline underline-offset-2 font-medium"
            title="Reset all data back to initial Udupi sample dataset"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* Main Header with traditional mango-leaf & marigold torana border */}
      <header className="no-print sticky top-0 z-40 border-b border-brand-border bg-brand-ivory/95 backdrop-blur-md shadow-soft">
        <ToranaBorder />
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 whitespace-nowrap group mr-2">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-brand-deep ring-2 ring-brand-gold/65 flex items-center justify-center shadow-soft shrink-0 text-brand-ivory group-hover:bg-brand-dark transition-colors">
              <JasmineFlowerIcon size={20} />
            </div>
            <div className="flex flex-col justify-center shrink-0">
              <span className="font-display font-bold text-base sm:text-lg xl:text-xl leading-none text-brand-deep tracking-tight whitespace-nowrap">
                BloomMarket
              </span>
              <span className="hidden sm:block text-[10px] leading-tight mt-1 font-semibold text-brand-saffron tracking-wider uppercase whitespace-nowrap">
                Hoovina Angadi • Udupi
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 shrink-0">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-2 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-brand-soft text-brand-deep'
                      : 'text-gray-600 hover:bg-brand-cream hover:text-brand-deep'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-2 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-brand-soft text-brand-deep'
                    : 'text-gray-600 hover:bg-brand-cream hover:text-brand-deep'
                }`
              }
            >
              About
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              data-no-translate="true"
              onClick={() => setLang((l) => (l === 'en' ? 'kn' : 'en'))}
              className={`h-9 px-2.5 sm:px-3 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-bold transition-colors shrink-0 ${
                lang === 'kn'
                  ? 'border-brand-deep bg-brand-deep text-white hover:bg-brand-dark'
                  : 'border-brand-border bg-white text-brand-deep hover:border-brand-deep/40'
              }`}
              title={lang === 'en' ? 'Translate page to Kannada' : 'Switch back to English'}
              aria-label={lang === 'en' ? 'Translate page to Kannada' : 'Switch back to English'}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="h-9 w-9 rounded-xl border border-brand-border bg-white flex items-center justify-center text-gray-600 hover:text-brand-deep hover:border-brand-deep/30 transition-colors shrink-0"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            {currentUser ? (
              <>
                {currentUser.role === 'farmer' && (
                  <Link
                    to="/listings/new"
                    className="hidden md:inline-flex xl:hidden 2xl:inline-flex items-center gap-1.5 rounded-xl bg-brand-soft border border-brand-mid/30 px-3 py-1.5 text-xs font-bold text-brand-deep hover:bg-brand-creamDark transition-colors whitespace-nowrap shrink-0"
                  >
                    <PlusCircle className="h-4 w-4 shrink-0" />
                    List Crop
                  </Link>
                )}

                <Link
                  to={dashboardPath}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-brand-deep px-3 py-2 text-xs font-semibold text-white hover:bg-brand-dark transition-colors whitespace-nowrap shrink-0"
                >
                  <LayoutDashboard className="h-4 w-4 text-brand-goldLight shrink-0" />
                  Dashboard
                </Link>

                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setNotifOpen((o) => !o);
                      if (!notifOpen && unreadCount > 0) markNotificationsRead();
                    }}
                    className="relative h-9 w-9 rounded-xl border border-brand-border bg-white flex items-center justify-center text-gray-600 hover:text-brand-deep hover:border-brand-deep/30"
                    aria-label="Notifications"
                  >
                    <Bell className="h-4 w-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-brand-border bg-white shadow-elevated p-3 z-50">
                      <div className="flex items-center justify-between pb-2 border-b border-brand-border mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                          Notifications
                        </span>
                        <button
                          onClick={() => setNotifOpen(false)}
                          className="text-xs text-gray-400 hover:text-gray-600"
                        >
                          Close
                        </button>
                      </div>
                      {myNotifs.length === 0 ? (
                        <p className="py-6 text-center text-xs text-gray-500">No notifications yet.</p>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {myNotifs.map((n) => (
                            <Link
                              key={n.id}
                              to={n.link || dashboardPath}
                              onClick={() => setNotifOpen(false)}
                              className="block rounded-xl bg-brand-cream/70 hover:bg-brand-soft/60 p-2.5 text-xs text-brand-ink transition-colors"
                            >
                              {n.message}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <Link
                  to="/profile"
                  className="hidden md:flex items-center gap-2 rounded-xl border border-brand-border bg-brand-cream/60 px-2 py-1.5 hover:border-brand-gold transition-colors shrink-0"
                  title="View profile"
                >
                  <div className="h-6 w-6 rounded-full bg-brand-deep text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="hidden 2xl:block text-left leading-tight max-w-[115px]">
                    <p className="text-xs font-bold text-brand-ink truncate">
                      {currentUser.role === 'buyer' && currentUser.companyName
                        ? currentUser.companyName
                        : currentUser.name}
                    </p>
                    <p className="text-[10px] font-semibold uppercase text-brand-mid">
                      {currentUser.role}
                    </p>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="hidden sm:inline-flex h-9 w-9 rounded-xl border border-brand-border bg-white items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200 transition-colors"
                  title="Log out"
                  aria-label="Log out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Link to="/auth" className="btn-secondary !py-1.5 !px-3 sm:!py-2 sm:!px-4 !text-xs sm:!text-sm">
                  Sign In
                </Link>
                <Link
                  to="/auth?mode=register"
                  className="hidden sm:inline-flex btn-primary !py-2 !px-4 !text-sm"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden h-9 w-9 rounded-xl border border-brand-border bg-white flex items-center justify-center text-brand-ink"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-brand-border bg-white px-4 py-4 space-y-2 shadow-card">
            {currentUser && (
              <div className="mb-3 flex items-center justify-between rounded-xl bg-brand-cream p-3 border border-brand-border">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full bg-brand-deep text-white font-bold flex items-center justify-center">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-ink">{currentUser.name}</p>
                    <p className="text-xs uppercase font-semibold text-brand-mid">
                      {currentUser.role} • {currentUser.location}
                    </p>
                  </div>
                </div>
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary !py-1.5 !px-3 !text-xs"
                >
                  Dashboard
                </Link>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive ? 'bg-brand-soft text-brand-deep' : 'text-gray-700 hover:bg-brand-cream'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 text-brand-deep" />
                  {label}
                </NavLink>
              ))}
              {currentUser?.role === 'farmer' && (
                <NavLink
                  to="/listings/new"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-brand-deep bg-brand-leaf/15"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Product Listing
                </NavLink>
              )}
              {currentUser && (
                <NavLink
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-brand-cream"
                >
                  <UserIcon className="h-4 w-4 text-brand-deep" />
                  My Profile
                </NavLink>
              )}
              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-brand-cream"
              >
                <Info className="h-4 w-4 text-brand-deep" />
                About &amp; Contact
              </NavLink>
            </div>
            {currentUser && (
              <div className="pt-2 border-t border-brand-border">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-semibold text-red-700"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 animate-page-bloom">{children}</main>

      {/* Footer */}
      <footer className="no-print border-t border-brand-gold/50 woven-surface text-brand-cream mt-16">
        <div className="kasavu-strip" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-brand-ivory ring-2 ring-brand-gold flex items-center justify-center text-brand-deep shrink-0">
                <JasmineFlowerIcon size={22} />
              </div>
              <div className="min-w-0">
                <span className="font-display font-bold text-xl text-brand-goldLight block leading-tight">
                  BloomMarket
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-100/80 block mt-0.5">
                  Hoovina Angadi • Coastal Karnataka
                </span>
              </div>
            </div>
            <p className="text-sm text-emerald-100/85 max-w-md leading-relaxed">
              "From Our Farms to Your Markets." Empowering Udupi's traditional floriculture growers in Shankarapura, Shirva, Innanje and Katapady with transparent pricing, assured buyback agreements, and direct buyer access.
            </p>
            <p className="mt-4 text-xs text-emerald-200/75">
              Note: College SIP Prototype MVP. All sample profiles, prices, digital agreements, and forecasts are illustrative demo records.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-leaf mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-emerald-100/90">
              <li><Link to="/marketplace" className="hover:text-white">Marketplace</Link></li>
              <li><Link to="/prices" className="hover:text-white">Live Market Prices</Link></li>
              <li><Link to="/buyback" className="hover:text-white">Buyback Agreements</Link></li>
              <li><Link to="/aggregation" className="hover:text-white">Cooperative Aggregation</Link></li>
              <li><Link to="/demand" className="hover:text-white">Demand Insights</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-leaf mb-3">
              Get Started
            </h4>
            <ul className="space-y-2 text-sm text-emerald-100/90">
              <li><Link to="/auth?mode=register&role=farmer" className="hover:text-white">Register as Farmer</Link></li>
              <li><Link to="/auth?mode=register&role=buyer" className="hover:text-white">Register as Buyer</Link></li>
              <li><Link to="/orders" className="hover:text-white">Orders &amp; Tracking</Link></li>
              <li><Link to="/profile" className="hover:text-white">Farmer Profile</Link></li>
              <li><Link to="/about" className="hover:text-white">About Us &amp; Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-emerald-200/80">
          © {new Date().getFullYear()} BloomMarket — Udupi Smart Floriculture Marketplace Prototype.
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}
