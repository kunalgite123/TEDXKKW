import { useEffect, useState } from 'react';
import { Check, Ticket, X } from 'lucide-react';
import { EVENT_META } from '../data/eventData';

const PASS_TIERS = [
  {
    id: 'student',
    label: 'KKW Student Pass',
    price: '₹499',
    note: 'Valid campus ID required at check-in',
  },
  {
    id: 'general',
    label: 'General Attendee',
    price: '₹999',
    note: 'Full-day auditorium & salon access',
  },
  {
    id: 'patron',
    label: 'Patron & Alumni',
    price: '₹1,799',
    note: 'Front rows + speaker mixer lunch',
  },
];

export default function RegistrationModal({ isOpen, onClose }) {
  const [tier, setTier] = useState('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTier = PASS_TIERS.find((t) => t.id === tier);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setTicketId(`KKW-27-${randomDigits}`);
  };

  const handleResetAndClose = () => {
    setTicketId('');
    setFullName('');
    setEmail('');
    setAffiliation('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E62B1E]">
              {EVENT_META.displayDate} · {EVENT_META.venue}
            </span>
            <h2
              id="register-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {ticketId ? 'Pass Reserved' : 'Reserve Your Seat'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-white hover:text-white"
            aria-label="Close registration modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {ticketId ? (
          <div className="mt-6 space-y-6">
            <div className="border border-[#E62B1E]/45 bg-[#181818] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-[#E62B1E]">
                  <Ticket className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
                    Official E-Pass Preview
                  </span>
                </div>
                <span className="font-mono text-xs text-neutral-300">
                  {ticketId}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                    Attendee
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {fullName}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                    Pass Tier
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {selectedTier?.label} ({selectedTier?.price})
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-neutral-300">
                Confirmation details have been prepared for{' '}
                <span className="text-white">{email}</span>. Please carry your
                pass code to the KKW Campus Auditorium check-in desk at 09:00 AM.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#E62B1E] hover:text-white"
            >
              <Check className="h-4 w-4" />
              <span>Done</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {/* Pass Tier Selection */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300">
                Select Pass Tier
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {PASS_TIERS.map((item) => {
                  const active = tier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={`cursor-pointer border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#E62B1E] bg-[#E62B1E]/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white">
                          {item.price}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active ? 'bg-[#E62B1E]' : 'bg-white/20'
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-neutral-200">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-neutral-400">
                        {item.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300"
                >
                  Full Name *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Deshpande"
                  className="mt-1.5 w-full border border-white/15 bg-[#181818] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E62B1E] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300"
                >
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@kkwagh.edu.in"
                  className="mt-1.5 w-full border border-white/15 bg-[#181818] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E62B1E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-affiliation"
                className="block font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300"
              >
                Department / Organization (Optional)
              </label>
              <input
                id="reg-affiliation"
                type="text"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder="Computer Engineering · KKW Campus"
                className="mt-1.5 w-full border border-white/15 bg-[#181818] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E62B1E] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-[#E62B1E]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#E62B1E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A]"
            >
              Confirm Seat Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
