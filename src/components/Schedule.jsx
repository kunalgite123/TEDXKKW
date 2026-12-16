import { useState } from 'react';
import { SCHEDULE_ITEMS } from '../data/eventData';

const FILTERS = ['All', 'Morning', 'Afternoon'];

export default function Schedule() {
  const [activePeriod, setActivePeriod] = useState('All');

  const filteredItems =
    activePeriod === 'All'
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.period === activePeriod);

  return (
    <section
      id="schedule"
      className="relative bg-[#F5F3EE] py-24 text-[#0A0A0A] sm:py-28"
      aria-labelledby="schedule-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#0A0A0A]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#E62B1E]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0A0A0A]/70">
                Schedule
              </span>
            </div>
            <h2
              id="schedule-heading"
              className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl"
            >
              Event timeline.
            </h2>
          </div>

          <div
            className="inline-flex w-fit rounded-full border border-[#0A0A0A]/15 bg-[#EAE6DF] p-1"
            role="tablist"
            aria-label="Filter schedule by time of day"
          >
            {FILTERS.map((period) => {
              const selected = activePeriod === period;
              return (
                <button
                  key={period}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePeriod(period)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                    selected
                      ? 'bg-[#0A0A0A] text-white shadow-sm'
                      : 'text-[#0A0A0A]/70 hover:text-[#0A0A0A]'
                  }`}
                >
                  {period}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="relative mt-10 border-l border-[#0A0A0A]/20 pl-6 sm:ml-4 sm:pl-10">
          {filteredItems.map((item) => (
            <li
              key={item.id}
              className="group relative border-b border-[#0A0A0A]/12 py-7 last:border-b-0 sm:py-8"
            >
              <span
                className="absolute -left-[30.5px] top-[34px] flex h-3 w-3 items-center justify-center rounded-full border border-[#0A0A0A]/45 bg-[#F5F3EE] transition-colors duration-300 group-hover:border-[#E62B1E] group-hover:bg-[#E62B1E] sm:-left-[46.5px] sm:top-[38px]"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                <span className="font-mono text-base font-semibold tracking-tight text-[#0A0A0A] sm:text-lg lg:col-span-3">
                  {item.time}
                </span>

                <div className="lg:col-span-5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#E62B1E] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]/60">
                    {item.speaker}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#0A0A0A]/75 lg:col-span-4">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
