import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_META } from '../data/eventData';
import Reveal from './Reveal';

function getTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

function padTwo(val) {
  return String(val).padStart(2, '0');
}

export default function Countdown({ onOpenRegister }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(EVENT_META.dateIso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(EVENT_META.dateIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const blocks = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-24 text-white sm:py-28"
      aria-labelledby="countdown-heading"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E62B1E]/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E62B1E]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                Countdown
              </span>
            </div>
            <h2
              id="countdown-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
            >
              The red circle awaits.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenRegister}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-[#E62B1E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-white hover:text-[#0A0A0A]"
          >
            <span>Register Now</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <Reveal>
          <div
            className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
            aria-live="off"
          >
            {blocks.map((block) => (
              <div
                key={block.label}
                className="border border-white/12 bg-[#121212]/90 p-5 transition-colors duration-300 hover:border-[#E62B1E]/60 sm:p-8"
              >
                <div className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-6xl lg:text-7xl">
                  {block.value}
                </div>
                <div className="mt-4 border-t border-white/10 pt-3 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                  {block.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
