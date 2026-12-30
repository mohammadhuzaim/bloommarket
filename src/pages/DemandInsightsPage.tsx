import React from 'react';
import { Sparkles, Calendar, TrendingUp, Sprout } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useApp } from '../store/AppContext';
import { PrototypeNotice } from '../components/Badges';

const CROP_DEMAND_INDEX = [
  { crop: 'Udupi Mallige', Index: 96, GrowthPct: 42 },
  { crop: 'Other Jasmine', Index: 84, GrowthPct: 28 },
  { crop: 'Marigold', Index: 78, GrowthPct: 35 },
  { crop: 'Rose', Index: 74, GrowthPct: 22 },
  { crop: 'Orchids', Index: 68, GrowthPct: 31 },
  { crop: 'Aromatic Herbs', Index: 61, GrowthPct: 19 },
];

const SEASONAL_TREND = [
  { month: 'Jan', Mallige: 72, Marigold: 65, Orchids: 55 },
  { month: 'Feb', Mallige: 85, Marigold: 68, Orchids: 60 },
  { month: 'Mar', Mallige: 92, Marigold: 74, Orchids: 62 },
  { month: 'Apr', Mallige: 88, Marigold: 70, Orchids: 58 },
  { month: 'May', Mallige: 95, Marigold: 72, Orchids: 66 },
  { month: 'Jun', Mallige: 68, Marigold: 55, Orchids: 64 },
  { month: 'Jul', Mallige: 62, Marigold: 50, Orchids: 60 },
  { month: 'Aug', Mallige: 86, Marigold: 78, Orchids: 65 },
  { month: 'Sep', Mallige: 90, Marigold: 88, Orchids: 70 },
  { month: 'Oct', Mallige: 94, Marigold: 96, Orchids: 74 },
  { month: 'Nov', Mallige: 98, Marigold: 92, Orchids: 78 },
  { month: 'Dec', Mallige: 96, Marigold: 84, Orchids: 82 },
];

const FESTIVALS = [
  { name: 'Coastal Wedding Muhurthams', window: 'Nov – Feb & Apr – May', crops: 'Udupi Mallige, Rose, Orchids', impact: '+45% to +60%' },
  { name: 'Varalakshmi & Ganesh Chaturthi', window: 'Aug – Sep', crops: 'Udupi Mallige, Marigold, Jasmine', impact: '+35% to +50%' },
  { name: 'Navaratri / Dasara & Deepavali', window: 'Oct – Nov', crops: 'Marigold, Udupi Mallige, Rose', impact: '+55% peak' },
  { name: 'Gulf Air-Freight Weekend Demand', window: 'Year-round (Thu–Sat)', crops: 'GI Udupi Mallige (Export Grade)', impact: '+25% to +35%' },
];

const CULTIVATION_SUGGESTIONS = [
  {
    crop: 'Udupi Mallige (GI-Tagged)',
    reason: 'Highest year-round margin in Shankarapura–Katapady belt with strong export pull.',
    horizon: 'Perennial • Daily morning pick',
  },
  {
    crop: 'Dendrobium Orchids (Shade-Net)',
    reason: 'Growing coastal resort, wedding décor, and Bengaluru boutique demand with 5-day shelf life.',
    horizon: 'Diversification crop',
  },
  {
    crop: 'Festival Marigold (Orange/Yellow)',
    reason: 'Quick 60–70 day cycle ideal for intercropping ahead of Dasara & Deepavali peaks.',
    horizon: 'Short-term cash crop',
  },
  {
    crop: 'Krishna Tulsi & Lemongrass',
    reason: 'Steady Ayurvedic and essential-oil procurement with much lower perishability risk.',
    horizon: 'Low-spoilage buffer crop',
  },
];

export function DemandInsightsPage() {
  const { state } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
          Demand Forecasting &amp; Market Intelligence
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
          Floriculture Demand Insights
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Understand upcoming festival surges, seasonal trends, and high-margin crop opportunities for Udupi farmers.
        </p>
      </div>

      <PrototypeNotice
        title="Illustrative Prototype Estimates"
        text="All demand indices, percentage spikes, and seasonal curves are sample prototype forecasts based on typical coastal Karnataka floriculture patterns — not live ML predictions."
      />

      {/* Published Association Demand Alerts */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-brand-ink flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-brand-deep" />
          High-Demand Alerts from Association
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {state.demandAlerts.map((a) => (
            <div key={a.id} className="card p-5 space-y-2.5 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="badge bg-brand-soft text-brand-deep border border-brand-leaf/40">
                  {a.crop}
                </span>
                <span
                  className={`badge ${
                    a.priority === 'Critical'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : a.priority === 'High'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-blue-50 text-blue-800 border border-blue-200'
                  }`}
                >
                  {a.priority}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-brand-ink">{a.title}</h3>
              <p className="text-xs text-gray-500">
                {a.event} • {a.period}
              </p>
              <div className="rounded-xl bg-brand-cream px-3 py-2 text-xs font-bold text-brand-deep inline-flex items-center gap-1.5 w-fit">
                <TrendingUp className="h-4 w-4 text-brand-leaf" />
                +{a.expectedSpikePct}% Expected Demand (Est.)
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mt-auto pt-1">{a.recommendation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-brand-ink">Expected Demand by Crop</h2>
            <p className="text-xs text-gray-500">Illustrative demand index (0–100) for next 30 days.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CROP_DEMAND_INDEX} layout="vertical" margin={{ left: 20, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DAC0" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#6E5D4B' }} />
                <YAxis type="category" dataKey="crop" width={105} tick={{ fontSize: 11, fill: '#4B3421' }} />
                <Tooltip />
                <Bar dataKey="Index" fill="#1B5E3A" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-brand-ink">Seasonal Demand Trends (Annual)</h2>
            <p className="text-xs text-gray-500">Illustrative relative demand curve across festivals &amp; monsoon.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SEASONAL_TREND} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DAC0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6E5D4B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6E5D4B' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Mallige" stroke="#1B5E3A" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Marigold" stroke="#E09F1F" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Orchids" stroke="#C46B7D" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Festival Calendar & Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 card p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-brand-ink flex items-center gap-2">
            <Calendar className="h-5 w-5 text-brand-deep" />
            Upcoming Festival &amp; Wedding Calendar
          </h2>
          <div className="divide-y divide-brand-border">
            {FESTIVALS.map((f) => (
              <div key={f.name} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-sm text-brand-ink">{f.name}</p>
                  <p className="text-xs text-gray-500">{f.window} • Key crops: {f.crops}</p>
                </div>
                <span className="badge bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {f.impact}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 card p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-brand-ink flex items-center gap-2">
            <Sprout className="h-5 w-5 text-brand-deep" />
            Suggested Crops for Future Cultivation
          </h2>
          <div className="space-y-3">
            {CULTIVATION_SUGGESTIONS.map((s) => (
              <div key={s.crop} className="rounded-xl bg-brand-cream border border-brand-border p-3.5">
                <p className="text-sm font-bold text-brand-deep">{s.crop}</p>
                <p className="text-xs text-gray-600 mt-1">{s.reason}</p>
                <p className="text-[11px] font-semibold text-gray-500 mt-1.5">{s.horizon}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
