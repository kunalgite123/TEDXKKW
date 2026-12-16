import { EVENT_META, SPONSOR_TIERS } from '../data/eventData';

function SponsorMark({ code }) {
  switch (code) {
    case 'SL':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <rect x="4" y="4" width="12" height="12" fill="currentColor" />
          <rect x="20" y="20" width="12" height="12" fill="#E62B1E" />
          <path d="M20 4h12v12H20z" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4 20h12v12H4z" fill="none" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'VC':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <polygon points="18,4 32,30 4,30" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18" cy="21" r="4" fill="#E62B1E" />
        </svg>
      );
    case 'KS':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <circle cx="15" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="24" cy="18" r="6" fill="#E62B1E" />
        </svg>
      );
    case 'NP':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <path d="M6 28V8l12 20V8" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="27" cy="11" r="3.5" fill="#E62B1E" />
          <line x1="27" y1="18" x2="27" y2="29" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'PA':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <line x1="7" y1="13" x2="7" y2="23" stroke="currentColor" strokeWidth="2.2" />
          <line x1="14" y1="8" x2="14" y2="28" stroke="currentColor" strokeWidth="2.2" />
          <line x1="21" y1="5" x2="21" y2="31" stroke="#E62B1E" strokeWidth="2.2" />
          <line x1="28" y1="11" x2="28" y2="25" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(-25 18 18)" fill="none" stroke="#E62B1E" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="relative bg-[#121212] py-24 text-white sm:py-28"
      aria-labelledby="sponsors-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#E62B1E]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                Sponsors
              </span>
            </div>
            <h2
              id="sponsors-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Our partners.
            </h2>
          </div>

          <a
            href={`mailto:${EVENT_META.email}?subject=TEDx%20KKW%20Sponsorship`}
            className="w-fit border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#E62B1E] hover:bg-[#E62B1E]"
          >
            Partner With Us
          </a>
        </div>

        <div className="mt-12 space-y-12">
          {SPONSOR_TIERS.map((group) => (
            <div key={group.tier}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
                {group.tier}
              </h3>

              <div
                className={`grid grid-cols-1 gap-px border border-white/10 bg-white/10 ${
                  group.partners.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {group.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="group flex items-center gap-4 bg-[#121212] p-7 transition-colors duration-300 hover:bg-[#191919]"
                  >
                    <div className="text-neutral-200 transition-colors duration-300 group-hover:text-white">
                      <SponsorMark code={partner.code} />
                    </div>
                    <p className="font-display text-xl font-bold tracking-tight text-white">
                      {partner.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
