import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { EVENT_META } from '../data/eventData';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'X / Twitter', href: 'https://x.com' },
];

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Footer({ onOpenRegister }) {
  return (
    <footer className="relative bg-[#0A0A0A] pb-12 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <a href="#home" className="inline-block font-display text-2xl font-bold">
              <span className="text-[#E62B1E]">TED</span>
              <sup className="ml-0.5 text-sm font-bold text-[#E62B1E]">x</sup>
              <span className="ml-1.5 text-white">KKW</span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
              Ideas Worth Spreading · {EVENT_META.displayDate}
            </p>
            <button
              type="button"
              onClick={onOpenRegister}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E62B1E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A]"
            >
              <span>Register</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-[#E62B1E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href={`mailto:${EVENT_META.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E62B1E]" />
                  <span>{EVENT_META.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+912532512876"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E62B1E]" />
                  <span>{EVENT_META.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-neutral-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E62B1E]" />
                <span>{EVENT_META.address}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              Social
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E62B1E]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} TEDx KKW. All rights reserved.</p>
          <p>This independent TEDx event is operated under license from TED.</p>
        </div>
      </div>
    </footer>
  );
}
