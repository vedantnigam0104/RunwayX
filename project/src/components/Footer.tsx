import { ArrowUpRight } from 'lucide-react';

const COLS = [
  {
    title: 'Platform',
    links: ['Portfolios', 'Bookings', 'Call sheets', 'Discovery', 'Verification'],
  },
  {
    title: 'Network',
    links: ['Designers', 'Models', 'Photographers', 'Stylists', 'Production'],
  },
  {
    title: 'Company',
    links: ['About', 'Journal', 'Careers', 'Press', 'Contact'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-cream-50 border-t border-ink-700">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a href="#top" className="font-display text-3xl font-semibold tracking-tightest">
              RUNWAY<span className="text-accent">X</span>
            </a>
            <p className="mt-5 max-w-sm text-cream-50/60 leading-relaxed">
              The professional ecosystem where fashion meets talent. Built
              for the people who create the industry — and the houses that
              hire them.
            </p>
            <a
              href="#apply"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-cream-50 hover:text-accent transition-colors"
            >
              Request access
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[11px] tracking-wider2 uppercase font-medium text-cream-50/40">
                  {c.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-sm text-cream-50/75 hover:text-cream-50 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ink-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-wider2 uppercase text-cream-50/40 font-medium">
          <span>© MMXXV RUNWAYX — Global</span>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-cream-50/70 transition-colors">Privacy</a>
            <a href="#top" className="hover:text-cream-50/70 transition-colors">Terms</a>
            <a href="#top" className="hover:text-cream-50/70 transition-colors">Instagram</a>
            <a href="#top" className="hover:text-cream-50/70 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
