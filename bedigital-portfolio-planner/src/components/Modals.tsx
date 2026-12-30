import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import type { LightboxItem } from '../data/portfolioData';

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function LightboxModal({ item, onClose, onBookSimilar }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0B0D17] border border-white/15 text-white overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-signature-gradient-h" />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#C040F0]">
                {item.category} · {item.metric}
              </p>
              <h3 id="lightbox-title" className="font-display text-2xl sm:text-3xl font-bold mt-2 text-balance">
                {item.title}
              </h3>
              <p className="text-sm text-white/65 mt-1">{item.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-6 text-[15px] leading-relaxed text-white/80">{item.description}</p>

          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-xs font-semibold text-white/60 mb-3">Key Deliverables & Breakdown</p>
            <ul className="space-y-2.5">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-white/85">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C040F0] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookSimilar();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 transition-all cursor-pointer"
            >
              Build Something Similar
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState('Full Acquisition System');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#0B0D17] border border-white/15 text-white overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-signature-gradient-h" />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 id="booking-modal-title" className="font-display text-2xl font-bold">
                Book a Strategy Call
              </h3>
              <p className="text-sm text-white/65 mt-1">
                Tell me about your business and acquisition goals.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close booking form"
              className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#C040F0] mx-auto" />
              <h4 className="font-display text-xl font-semibold mt-4">Request Received</h4>
              <p className="text-sm text-white/75 mt-2 max-w-sm mx-auto leading-relaxed">
                Thanks, {name}. I have noted your interest in <span className="text-white">{focus}</span> and will reach out to <span className="text-white">{email}</span> shortly to schedule our call.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 px-6 py-2.5 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 transition-all cursor-pointer"
              >
                Back to Portfolio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-name" className="block text-xs font-medium text-white/75 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#03040A] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C040F0]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-email" className="block text-xs font-medium text-white/75 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#03040A] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C040F0]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-company" className="block text-xs font-medium text-white/75 mb-1.5">
                    Company or Website
                  </label>
                  <input
                    id="bk-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="acmeagency.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#03040A] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C040F0]"
                  />
                </div>
                <div>
                  <label htmlFor="bk-focus" className="block text-xs font-medium text-white/75 mb-1.5">
                    Primary Focus
                  </label>
                  <select
                    id="bk-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#03040A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C040F0]"
                  >
                    <option value="Full Acquisition System">Full Acquisition System</option>
                    <option value="Offer Creation & LinkedIn">Offer Creation & LinkedIn</option>
                    <option value="Landing Pages & Funnels">Landing Pages & Funnels</option>
                    <option value="Paid Ads (Meta & Google)">Paid Ads (Meta & Google)</option>
                    <option value="Cold Email & Lead Sourcing">Cold Email & Lead Sourcing</option>
                    <option value="CRM & AI Automations">CRM & AI Automations</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bk-notes" className="block text-xs font-medium text-white/75 mb-1.5">
                  Current Bottleneck
                </label>
                <textarea
                  id="bk-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your target monthly calls, revenue goal, or current channels..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#03040A] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C040F0] resize-none"
                />
              </div>

              {error && <p className="text-xs text-[#F28BFA] font-medium">{error}</p>}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 transition-all cursor-pointer"
                >
                  Request Strategy Call
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
