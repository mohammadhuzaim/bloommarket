import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Flower2, Sprout, ShoppingBag, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { UDUPI_LOCATIONS } from '../lib/format';
import { UserRole } from '../types';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const initialRole: Extract<UserRole, 'farmer' | 'buyer'> =
    searchParams.get('role') === 'buyer' ? 'buyer' : 'farmer';

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('ravi@bloommarket.demo');
  const [password, setPassword] = useState('demo');
  const [role, setRole] = useState<Extract<UserRole, 'farmer' | 'buyer'>>(initialRole);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Shankarapura');
  const [orgName, setOrgName] = useState('');
  const [buyerType, setBuyerType] = useState<'Wholesaler' | 'Exporter' | 'Retail Chain' | 'Temple / Event Supplier'>('Wholesaler');
  const [error, setError] = useState('');

  const { state, login, loginAsDemo, register } = useApp();
  const navigate = useNavigate();

  const routeForRole = (r: UserRole) => (r === 'farmer' ? '/farmer' : r === 'buyer' ? '/buyer' : '/admin');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    const res = login(email, password);
    if (!res.ok || !res.user) {
      setError(res.error || 'Login failed.');
      return;
    }
    navigate(routeForRole(res.user.role));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !password.trim() || !phone.trim() || !location.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters (demo prototype).');
      return;
    }
    const res = register({
      name,
      email,
      password,
      role,
      phone,
      location,
      farmName: role === 'farmer' ? orgName : undefined,
      companyName: role === 'buyer' ? orgName : undefined,
      buyerType: role === 'buyer' ? buyerType : undefined,
    });
    if (!res.ok || !res.user) {
      setError(res.error || 'Registration failed.');
      return;
    }
    navigate(routeForRole(res.user.role));
  };

  const quickDemoAccounts = [
    {
      id: 'farmer-ravi',
      label: 'Ravi Kumar',
      sub: 'Farmer • Shankarapura (GI Verified)',
      icon: Sprout,
      badge: 'Farmer Demo',
      email: 'ravi@bloommarket.demo',
    },
    {
      id: 'farmer-lakshmi',
      label: 'Lakshmi',
      sub: 'Farmer • Shirva',
      icon: Sprout,
      badge: 'Farmer Demo',
      email: 'lakshmi@bloommarket.demo',
    },
    {
      id: 'buyer-mangalore',
      label: 'Mangalore Flower Traders',
      sub: 'Wholesaler • Mangalore',
      icon: ShoppingBag,
      badge: 'Buyer Demo',
      email: 'mangalore@bloommarket.demo',
    },
    {
      id: 'buyer-gulf',
      label: 'Gulf Floral Exports',
      sub: 'Exporter • Dubai / Mangaluru Hub',
      icon: ShoppingBag,
      badge: 'Exporter Demo',
      email: 'gulf@bloommarket.demo',
    },
    {
      id: 'admin-association',
      label: 'Udupi Growers Association',
      sub: 'Admin • Market Prices & Approvals',
      icon: ShieldCheck,
      badge: 'Admin Demo',
      email: 'admin@bloommarket.demo',
    },
  ].filter((a) => state.users.some((u) => u.id === a.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-6 card p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="h-10 w-10 rounded-xl bg-brand-deep flex items-center justify-center">
              <Flower2 className="h-5 w-5 text-brand-leaf" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-brand-ink">
                {mode === 'login' ? 'Sign In to BloomMarket' : 'Create Your Demo Account'}
              </h1>
              <p className="text-xs text-gray-500">
                Sample local authentication persisted in browser storage.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 rounded-xl bg-brand-cream p-1 border border-brand-border mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 text-sm font-bold rounded-lg transition-all ${
                mode === 'login' ? 'bg-white text-brand-deep shadow-sm' : 'text-gray-500 hover:text-brand-ink'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 text-sm font-bold rounded-lg transition-all ${
                mode === 'register' ? 'bg-white text-brand-deep shadow-sm' : 'text-gray-500 hover:text-brand-ink'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 font-medium">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="label-field">Email Address</label>
                <input
                  type="email"
                  className="input-field"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ravi@bloommarket.demo"
                  required
                />
              </div>
              <div>
                <label className="label-field">Password</label>
                <input
                  type="password"
                  className="input-field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="demo"
                  required
                />
                <p className="mt-1 text-[11px] text-gray-500">
                  Demo account password is <code className="font-bold text-brand-deep">demo</code>
                </p>
              </div>
              <button type="submit" className="btn-primary w-full !py-3">
                Sign In
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="label-field">I am registering as</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('farmer')}
                    className={`rounded-xl border p-3 text-left transition-all flex items-center gap-2.5 ${
                      role === 'farmer'
                        ? 'border-brand-deep bg-brand-soft/60 text-brand-deep ring-1 ring-brand-deep'
                        : 'border-brand-border bg-white text-gray-600'
                    }`}
                  >
                    <Sprout className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold">Farmer</p>
                      <p className="text-[11px] opacity-80">Sell flowers directly</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('buyer')}
                    className={`rounded-xl border p-3 text-left transition-all flex items-center gap-2.5 ${
                      role === 'buyer'
                        ? 'border-brand-deep bg-brand-soft/60 text-brand-deep ring-1 ring-brand-deep'
                        : 'border-brand-border bg-white text-gray-600'
                    }`}
                  >
                    <ShoppingBag className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold">Buyer / Exporter</p>
                      <p className="text-[11px] opacity-80">Procure &amp; buyback</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Full Name *</label>
                  <input
                    type="text"
                    className="input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'farmer' ? 'e.g. Mahesh Poojary' : 'e.g. Kiran Rao'}
                    required
                  />
                </div>
                <div>
                  <label className="label-field">Phone (Sample) *</label>
                  <input
                    type="text"
                    className="input-field"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 00000"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">
                    {role === 'farmer' ? 'Farm Name' : 'Company Name'}
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder={role === 'farmer' ? 'Green Jasmine Farm' : 'Coastal Floral Exports'}
                  />
                </div>
                <div>
                  <label className="label-field">Village / City *</label>
                  {role === 'farmer' ? (
                    <select
                      className="input-field"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    >
                      {UDUPI_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      className="input-field"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Mangalore, Bengaluru"
                      required
                    />
                  )}
                </div>
              </div>

              {role === 'buyer' && (
                <div>
                  <label className="label-field">Buyer Type</label>
                  <select
                    className="input-field"
                    value={buyerType}
                    onChange={(e) => setBuyerType(e.target.value as typeof buyerType)}
                  >
                    <option value="Wholesaler">Wholesaler</option>
                    <option value="Exporter">Exporter</option>
                    <option value="Retail Chain">Retail Chain</option>
                    <option value="Temple / Event Supplier">Temple / Event Supplier</option>
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Email Address *</label>
                  <input
                    type="email"
                    className="input-field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.demo"
                    required
                  />
                </div>
                <div>
                  <label className="label-field">Password *</label>
                  <input
                    type="password"
                    className="input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 4 chars"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full !py-3">
                Create Account &amp; Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* One-Click Demo Switcher */}
        <div className="lg:col-span-6 space-y-4">
          <div className="card p-6 sm:p-7 bg-gradient-to-br from-white to-brand-cream/70">
            <div className="flex items-center gap-2 mb-1">
              <UserCheck className="h-5 w-5 text-brand-deep" />
              <h2 className="text-lg font-extrabold text-brand-ink">
                Quick One-Click Demo Access
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mb-5">
              For SIP Demo Day presentations, click any sample role below to sign in instantly and test the end-to-end buyback workflow.
            </p>

            <div className="space-y-3">
              {quickDemoAccounts.map(({ id, label, sub, icon: Icon, badge, email: demoEmail }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    const u = loginAsDemo(id);
                    if (u) navigate(routeForRole(u.role));
                  }}
                  className="w-full rounded-2xl border border-brand-border bg-white p-4 text-left flex items-center justify-between gap-3 hover:border-brand-deep hover:shadow-card transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-11 w-11 rounded-xl bg-brand-soft text-brand-deep flex items-center justify-center shrink-0 group-hover:bg-brand-deep group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-brand-ink">{label}</p>
                        <span className="badge bg-brand-cream text-brand-deep border border-brand-border text-[10px]">
                          {badge}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 truncate">{sub}</p>
                      <p className="text-[11px] text-gray-400 font-mono truncate">{demoEmail}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-brand-deep group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-gold/50 woven-surface text-brand-cream p-5 text-xs sm:text-sm space-y-2 shadow-card">
            <p className="font-bold text-brand-goldLight uppercase tracking-wider text-xs">
              Suggested SIP Demo Flow
            </p>
            <ol className="list-decimal list-inside space-y-1 text-emerald-100/95">
              <li>Sign in as <strong>Ravi Kumar (Farmer)</strong> &amp; add a new Udupi Mallige listing.</li>
              <li>Log out &amp; sign in as <strong>Mangalore Flower Traders (Buyer)</strong>.</li>
              <li>Find the new listing in Marketplace &amp; submit a purchase request.</li>
              <li>Switch back to <strong>Ravi Kumar</strong> → accept request &amp; mark Ready for Pickup.</li>
              <li>Switch to <strong>Buyer</strong> → confirm delivery &amp; complete demo payment.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
