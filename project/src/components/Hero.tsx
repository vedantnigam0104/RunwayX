import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, Star } from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=2000';

const CARD_A =
  'https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg?auto=compress&cs=tinysrgb&w=600';
const CARD_B =
  'https://images.pexels.com/photos/3752874/pexels-photo-3752874.jpeg?auto=compress&cs=tinysrgb&w=600';

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Subtle parallax on the background + content layers
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${progress * 18}%, 0) scale(1.18)`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink-900"
    >
      {/* Cinematic background with parallax */}
      <div className="absolute inset-0 will-change-transform">
        <div
          ref={bgRef}
          className="absolute inset-[-8%] will-change-transform"
          style={{ transform: 'scale(1.18)' }}
        >
          <img
            src={HERO_IMG}
            alt="Runway show"
            className={`h-full w-full object-cover object-center transition-opacity duration-[2s] ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
        {/* Cinematic grade */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/30 to-ink-900/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/55 via-transparent to-ink-900/25" />
        <div className="absolute inset-0 grain opacity-[0.14] mix-blend-overlay" />
        {/* Letterbox bars for cinematic framing */}
        <div className="absolute top-0 inset-x-0 h-px bg-cream-50/10" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-cream-50/10" />
      </div>

      {/* Floating editorial glass cards (desktop only) */}
      <FloatingCards mounted={mounted} />

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col">
        {/* Top meta */}
        <div
          className={`px-6 pt-28 lg:pt-32 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between text-[10px] tracking-wider2 uppercase font-medium text-cream-50/70">
            <span className="hidden items-center gap-2 sm:flex">
              <span className="h-px w-6 bg-accent" />
              Vol. 01 — The Talent Issue
            </span>
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Now accepting creatives
            </span>
          </div>
        </div>

        {/* Headline block */}
        <div className="flex flex-1 flex-col justify-center px-6 lg:px-10">
          <div className="mx-auto w-full max-w-[1400px]">
            {/* Eyebrow */}
            <div
              className={`mb-7 overflow-hidden transition-all duration-700 ${
                mounted ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span
                className={`inline-flex items-center gap-2.5 text-[11px] tracking-wider2 uppercase font-medium text-cream-50/80 ${
                  mounted ? 'animate-clip-reveal' : ''
                }`}
                style={{ animationDelay: '0.15s' }}
              >
                <Star className="h-3 w-3 fill-accent text-accent" />
                The professional ecosystem for fashion
              </span>
            </div>

            {/* Headline with per-line reveal */}
            <h1 className="font-display font-light leading-[0.92] tracking-tightest text-cream-50">
              <LineReveal delay={0.25} mounted={mounted}>
                <span className="block text-[14.5vw] sm:text-[11vw] lg:text-[8.6vw] xl:text-[132px]">
                  Where Fashion
                </span>
              </LineReveal>
              <LineReveal delay={0.42} mounted={mounted}>
                <span className="block text-[14.5vw] sm:text-[11vw] lg:text-[8.6vw] xl:text-[132px]">
                  <span className="italic font-normal text-cream-50/95">Meets</span>
                  <span className="text-accent"> Talent.</span>
                </span>
              </LineReveal>
            </h1>

            {/* Sub + CTA row */}
            <div
              className={`mt-12 lg:mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between transition-all duration-1000 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.9s' }}
            >
              <p className="max-w-md text-cream-50/80 text-base lg:text-[17px] leading-[1.65] font-light">
                One network for the people who build fashion — designers,
                models, photographers, stylists, and the houses that bring
                them together. Verified. Bookable. Unmissable.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#apply"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-cream-50 px-8 py-4 text-sm font-medium text-ink-900 transition-colors duration-500 hover:text-cream-50"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:scale-x-100" />
                  <span className="relative z-10">Request access</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#platform"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/30 bg-cream-50/5 px-8 py-4 text-sm font-medium text-cream-50 backdrop-blur-md transition-all duration-500 hover:border-cream-50/60 hover:bg-cream-50/10"
                >
                  Explore the platform
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`px-6 pb-8 lg:pb-10 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
          style={{ transitionDelay: '1.15s' }}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between text-[10px] tracking-wider2 uppercase font-medium text-cream-50/55">
            <span className="flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              Scroll to explore
            </span>
            <span className="hidden sm:block">Est. MMXXV — Global</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- per-line reveal ---------- */
function LineReveal({
  children,
  delay,
  mounted,
}: {
  children: React.ReactNode;
  delay: number;
  mounted: boolean;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span
        className={`block ${mounted ? 'animate-rise-line' : ''}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </span>
    </span>
  );
}

/* ---------- floating editorial glass cards ---------- */
function FloatingCards({ mounted }: { mounted: boolean }) {
  return (
    <>
      {/* Card A — top right */}
      <div
        className={`pointer-events-none absolute right-[3%] top-[20%] z-20 hidden w-56 lg:block transition-all duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionDelay: '1.1s' }}
      >
        <div className="animate-float-card">
          <div className="overflow-hidden rounded-xl border border-cream-50/20 bg-cream-50/10 p-2 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="overflow-hidden rounded-lg">
              <img
                src={CARD_A}
                alt="Model"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 py-2.5">
              <div>
                <p className="text-[9px] tracking-wider2 uppercase text-cream-50/60 font-medium">
                  Verified
                </p>
                <p className="font-display text-sm text-cream-50">Amara L.</p>
              </div>
              <span className="rounded-full bg-accent/90 px-2 py-0.5 text-[8px] tracking-wider2 uppercase font-medium text-cream-50">
                Model
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card B — bottom left */}
      <div
        className={`pointer-events-none absolute bottom-[16%] left-[3%] z-20 hidden w-52 xl:block transition-all duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionDelay: '1.3s' }}
      >
        <div className="animate-float-card-slow">
          <div className="overflow-hidden rounded-xl border border-cream-50/20 bg-cream-50/10 p-2 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex gap-3 px-1 pt-1">
              <img
                src={CARD_B}
                alt="Designer"
                className="h-14 w-14 rounded-lg object-cover"
              />
              <div className="flex flex-col justify-center">
                <p className="text-[9px] tracking-wider2 uppercase text-cream-50/60 font-medium">
                  Booking
                </p>
                <p className="font-display text-sm text-cream-50">Maison Vela</p>
                <p className="text-[10px] text-cream-50/50">SS25 Campaign</p>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-ink-900/40 px-3 py-2">
              <span className="text-[9px] tracking-wider2 uppercase text-cream-50/50 font-medium">
                Crew
              </span>
              <span className="text-[11px] font-medium text-accent">6 / 8</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
