import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Send, Sprout } from 'lucide-react';
import { useApp } from '../store/AppContext';

export function AboutContactPage() {
  const { submitInquiry } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Farmer');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const challenges = [
    ['No guaranteed buyback or fixed-price agreements', 'Digital fixed-price & minimum-price buyback agreements prior to harvest.'],
    ['Daily price fluctuations controlled by intermediaries', 'Transparent daily indicative & admin-verified market price dashboard.'],
    ['Lack of direct access to wholesalers & exporters', 'Centralized marketplace linking directly to Mangalore, Bengaluru, Mumbai & Gulf buyers.'],
    ['Highly perishable flowers sold within hours', 'Pre-committed harvest matching & Ready-for-Pickup tracking workflow.'],
    ['No demand forecasting or price visibility', 'Festival, wedding & seasonal demand insights dashboard.'],
    ['Fragmented production among small farmers', 'Cooperative Aggregation module pooling small lots into 100+ kg bulk orders.'],
    ['Unsold produce causing financial losses', 'Advance demand visibility reduces distress selling and unsold waste.'],
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    submitInquiry({ name: name.trim(), email: email.trim(), role, message: message.trim() });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Mission Hero */}
      <div className="rounded-3xl banana-leaf-wash border border-brand-gold/50 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-card">
        <div className="lg:col-span-8 space-y-4">
          <span className="badge bg-brand-ivory text-brand-deep border border-brand-gold/45">
            <Sprout className="h-3.5 w-3.5 text-brand-mid" />
            About BloomMarket
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark">
            Preserving Udupi's GI-Tagged Floriculture Heritage With Modern Trade Technology
          </h1>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-2xl">
            Traditional Udupi Mallige growers across Shankarapura, Shirva, Innanje, and Katapady produce some of India's most fragrant jasmine buds. BloomMarket bridges small-scale family farms directly to domestic wholesalers and international exporters.
          </p>
        </div>
        <div className="lg:col-span-4 rounded-2xl p-2 bg-gradient-to-br from-brand-goldLight to-brand-ivory border border-brand-gold/50 shadow-elevated">
          <div className="rounded-xl overflow-hidden">
            <img src="/images/crop-udupi-mallige.jpg" alt="Udupi Mallige GI tagged jasmine" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>

      {/* Problem -> Solution Matrix */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Why We Built This
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Solving 7 Core Challenges Faced by Udupi Growers
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map(([prob, sol], idx) => (
            <div key={idx} className="card p-5 flex items-start gap-3.5">
              <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand-deep font-extrabold text-sm flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-amber-700">{prob}</p>
                <p className="text-sm font-medium text-brand-ink mt-1 flex items-start gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-leaf shrink-0 mt-0.5" />
                  {sol}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-2xl font-extrabold text-brand-ink">Contact the Prototype Team</h2>
          <p className="text-sm text-gray-600">
            Have questions about onboarding a farmer cooperative or participating in a buyback pilot? Send a message below (logged inside the Demo Admin inbox).
          </p>
          <div className="card p-5 space-y-3 text-sm text-gray-700">
            <p className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-deep shrink-0 mt-0.5" />
              <span>Shankarapura–Shirva Floriculture Belt, Udupi District, Karnataka 574115 (Sample Hub)</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-brand-deep shrink-0" />
              <span>+91 820 252 1000 (Sample Association Desk)</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-brand-deep shrink-0" />
              <span>hello@bloommarket.demo</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 card p-6 sm:p-8 space-y-4">
          <h3 className="text-lg font-extrabold text-brand-ink">Send an Inquiry</h3>
          {submitted && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800 font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-leaf shrink-0" />
              Message submitted! You can view it under Admin Dashboard → Analytics → Contact Inquiries.
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Your Name *</label>
              <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="label-field">Email *</label>
              <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>
          <div>
            <label className="label-field">I am a</label>
            <select className="input-field" value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Farmer</option>
              <option>Buyer / Wholesaler</option>
              <option>Exporter</option>
              <option>Farmer Association / Cooperative</option>
              <option>SIP Evaluator / Faculty</option>
            </select>
          </div>
          <div>
            <label className="label-field">Message *</label>
            <textarea rows={4} className="input-field" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your inquiry or feedback..." required />
          </div>
          <button type="submit" className="btn-primary">
            <Send className="h-4 w-4" />
            Submit Inquiry
          </button>
        </form>
      </section>
    </div>
  );
}
