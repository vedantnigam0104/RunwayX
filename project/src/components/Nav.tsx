import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Network', href: '#network' },
  { label: 'Studio', href: '#studio' },
  { label: 'Journal', href: '#journal' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/85 backdrop-blur-xl border-b border-ink-200/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="font-display text-2xl lg:text-[26px] font-semibold tracking-tightest text-ink-900">
              RUNWAY
              <span className="text-accent">X</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] font-medium tracking-wide text-ink-700 hover:text-ink-900 transition-colors relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#apply"
              className="text-[13px] font-medium text-ink-700 hover:text-ink-900 transition-colors px-3 py-2"
            >
              Sign in
            </a>
            <a
              href="#apply"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink-900 text-cream-50 text-[13px] font-medium px-5 py-2.5 hover:bg-accent transition-colors duration-300"
            >
              Request access
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-ink-900"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile sheet */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            open ? 'max-h-96 pb-6' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-1 pt-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display text-ink-800 border-b border-ink-200/50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink-900 text-cream-50 text-sm font-medium px-5 py-3"
            >
              Request access
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
