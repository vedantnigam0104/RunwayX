import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="apply" className="relative bg-ink-900 text-cream-50 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2065195/pexels-photo-2065195.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/85 to-ink-900/70" />
        <div className="absolute inset-0 grain opacity-[0.1] mix-blend-overlay" />
      </div>

      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} relative mx-auto max-w-[1100px] px-6 lg:px-10 py-28 lg:py-44 text-center`}
      >
        <span className="text-[11px] tracking-wider2 uppercase font-medium text-accent">
          04 — Access
        </span>
        <h2 className="mt-6 font-display font-light leading-[0.98] tracking-tightest text-4xl sm:text-6xl lg:text-7xl text-balance">
          The fashion industry runs on who you know.
          <br />
          <span className="italic text-accent">Now everyone knows you.</span>
        </h2>
        <p className="mt-8 mx-auto max-w-xl text-cream-50/75 text-lg leading-relaxed">
          RUNWAYX is invite-only for verified creatives and houses. Request
          access and we’ll review your work within 48 hours.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 mx-auto max-w-md flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            required
            placeholder="you@studio.com"
            className="flex-1 rounded-full bg-cream-50/10 border border-cream-50/25 px-6 py-4 text-sm text-cream-50 placeholder:text-cream-50/40 focus:outline-none focus:border-accent focus:bg-cream-50/15 transition-colors"
          />
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 text-ink-900 text-sm font-medium px-7 py-4 hover:bg-accent hover:text-cream-50 transition-colors duration-300"
          >
            Request access
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </form>
        <p className="mt-4 text-[11px] tracking-wider2 uppercase text-cream-50/40 font-medium">
          No spam. Reviewed by humans.
        </p>
      </div>
    </section>
  );
}
