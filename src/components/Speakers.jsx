import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, X } from 'lucide-react';
import { SPEAKERS } from '../data/eventData';
import Reveal from './Reveal';

export default function Speakers({ onOpenRegister }) {
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);

  useEffect(() => {
    if (!selectedSpeaker) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedSpeaker(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedSpeaker]);

  return (
    <section
      id="speakers"
      className="relative bg-[#0A0A0A] py-24 text-white sm:py-28"
      aria-labelledby="speakers-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-white/15 pb-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#E62B1E]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              Speakers
            </span>
          </div>
          <h2
            id="speakers-heading"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Six voices on stage.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SPEAKERS.map((speaker, idx) => (
            <Reveal key={speaker.id} delayMs={(idx % 3) * 80} className="flex">
              <article className="group flex w-full flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedSpeaker(speaker)}
                  className="flex flex-1 cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B1E]"
                  aria-label={`View talk details for ${speaker.name}`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#141414] transition-colors duration-500 group-hover:border-[#E62B1E]/75">
                    <img
                      src={speaker.image}
                      alt={`${speaker.name} — ${speaker.profession}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#E62B1E] sm:text-2xl">
                      {speaker.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                      {speaker.profession}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {speaker.shortDesc}
                    </p>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedSpeaker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaker-modal-name"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#111111] text-white md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] w-full bg-[#181818] md:col-span-5 md:aspect-auto md:min-h-[400px]">
              <img
                src={selectedSpeaker.image}
                alt={selectedSpeaker.name}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E62B1E]">
                    {selectedSpeaker.index} / 06
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSpeaker(null)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-white hover:text-white"
                    aria-label="Close speaker details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  id="speaker-modal-name"
                  className="mt-3 font-display text-3xl font-bold tracking-tight text-white"
                >
                  {selectedSpeaker.name}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                  {selectedSpeaker.profession}
                </p>

                <p className="mt-5 border-l-2 border-[#E62B1E] pl-4 font-serif text-2xl italic text-white">
                  &ldquo;{selectedSpeaker.talkTitle}&rdquo;
                </p>

                <p className="mt-5 text-sm leading-relaxed text-neutral-300">
                  {selectedSpeaker.fullBio}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-neutral-300">
                  <Clock className="h-3.5 w-3.5 text-[#E62B1E]" />
                  {selectedSpeaker.sessionSlot}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedSpeaker(null);
                    onOpenRegister();
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E62B1E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A]"
                >
                  <span>Attend</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
