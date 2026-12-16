import { ArrowDown, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { EVENT_META } from '../data/eventData';

export default function Hero({ onOpenRegister }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0A0A0A] pt-20 text-white"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={EVENT_META.heroImage}
          alt=""
          className="h-full w-full scale-[1.02] object-cover object-center opacity-55"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/75" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <h1
          id="hero-heading"
          className="font-display text-[clamp(2.6rem,8.6vw,7.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em] text-white"
        >
          IDEAS
          <br />
          WORTH
          <br />
          SPREADING
          <span className="text-[#E62B1E]">.</span>
        </h1>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
          <p className="max-w-lg text-base leading-relaxed text-neutral-300 sm:text-lg lg:col-span-6">
            An independently organized TEDx university event uniting researchers,
            architects, and storytellers on one Nashik stage.
          </p>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:col-span-6 lg:justify-end lg:gap-8">
            <div className="space-y-2 border-l-2 border-[#E62B1E] pl-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#E62B1E]" />
                <span>{EVENT_META.displayDate}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-300">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E62B1E]" />
                <span>{EVENT_META.venue}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenRegister}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#E62B1E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-white hover:text-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#about"
                aria-label="Scroll to About section"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0A0A0A]"
              >
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
