import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'speakers', label: 'Speakers', href: '#speakers' },
  { id: 'schedule', label: 'Schedule', href: '#schedule' },
  { id: 'sponsors', label: 'Sponsors', href: '#sponsors' },
];

export default function Navbar({ onOpenRegister }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#0A0A0A]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0A0A0A]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="font-display text-2xl font-bold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B1E]"
            aria-label="TEDx KKW Home"
          >
            <span className="text-[#E62B1E]">TED</span>
            <sup className="ml-0.5 text-sm font-bold text-[#E62B1E]">x</sup>
            <span className="ml-1.5 font-semibold text-white">KKW</span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#E62B1E] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenRegister}
              className="group hidden cursor-pointer items-center gap-2 rounded-full bg-[#E62B1E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline-flex"
            >
              <span>Register</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-white/35 md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0A0A0A]/98 px-6 py-8 backdrop-blur-xl transition-all duration-300 md:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              tabIndex={mobileOpen ? 0 : -1}
              className="py-5 text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#E62B1E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => {
            setMobileOpen(false);
            onOpenRegister();
          }}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E62B1E] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B91C12]"
        >
          <span>Register Now</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
