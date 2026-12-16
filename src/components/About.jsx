import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const PILLARS = [
  { number: '06', label: 'Speakers' },
  { number: '18', label: 'Minutes Per Talk' },
  { number: '500', label: 'Auditorium Seats' },
];

export default function About({ onOpenRegister }) {
  return (
    <section
      id="about"
      className="relative bg-[#F5F3EE] py-24 text-[#0A0A0A] sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex items-center gap-3 border-b border-[#0A0A0A]/15 pb-5">
          <span className="h-2 w-2 rounded-full bg-[#E62B1E]" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0A0A0A]/70">
            About
          </span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2
                id="about-heading"
                className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl"
              >
                A campus stage built for{' '}
                <span className="font-serif font-normal italic text-[#E62B1E]">
                  audacious
                </span>{' '}
                questions.
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <p className="text-base leading-relaxed text-[#0A0A0A]/80 sm:text-lg">
                Operated under official TED license at K.K. Wagh Campus,{' '}
                <strong className="font-semibold text-[#0A0A0A]">TEDx KKW</strong>{' '}
                brings together scientists, designers, and cultural voices to share
                concise talks that spark dialogue beyond the classroom.
              </p>

              <button
                type="button"
                onClick={onOpenRegister}
                className="group inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:text-[#E62B1E]"
              >
                <span>Reserve Your Seat</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-16 grid grid-cols-1 divide-y divide-[#0A0A0A]/15 border-y border-[#0A0A0A]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PILLARS.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline gap-4 py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
                  {item.number}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E62B1E]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
