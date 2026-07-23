import { useReveal } from '@/hooks/useReveal';
import { Layers, CalendarClock, ShieldCheck, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: Layers,
    title: 'Living portfolios',
    desc: 'Not a static grid. Verified work, campaign credits, and real-time availability — all in one profile.',
  },
  {
    icon: CalendarClock,
    title: 'Booking & call sheets',
    desc: 'Post a brief, receive curated talent, confirm bookings, and run the call sheet without leaving the platform.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified & trusted',
    desc: 'Every member is vetted. Credits are authenticated. Collaborations carry reputation that travels with you.',
  },
  {
    icon: Sparkles,
    title: 'Discovery, by fit',
    desc: 'Our matching engine surfaces talent by aesthetic, campaign history, and availability — not just follower count.',
  },
];

export default function Platform() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="platform" className="bg-ink-900 text-cream-50 py-24 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-[0.08] mix-blend-overlay pointer-events-none" />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16 lg:mb-24`}
        >
          <div className="lg:col-span-7">
            <span className="text-[11px] tracking-wider2 uppercase font-medium text-accent">
              01 — The Platform
            </span>
            <h2 className="mt-5 font-display font-light leading-[1.02] tracking-tightest text-4xl sm:text-5xl lg:text-6xl text-balance">
              The operating system for fashion collaboration.
            </h2>
          </div>
          <p className="lg:col-span-5 text-cream-50/70 text-lg leading-relaxed">
            Behance-grade portfolios, LinkedIn-grade trust, and Partiful-grade
            energy — engineered into a single workflow the industry actually
            uses every day.
          </p>
        </div>

        {/* Feature split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-ink-700">
              <img
                src="https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Runway"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                <p className="text-[11px] tracking-wider2 uppercase text-cream-50/70 font-medium">
                  Now showing
                </p>
                <p className="mt-2 font-display text-2xl lg:text-3xl font-light">
                  Spring/Summer Atelier Series
                </p>
              </div>
            </div>
          </div>

          {/* Features list */}
          <div className="lg:col-span-7 flex flex-col">
            {FEATURES.map((f, i) => (
              <FeatureRow key={f.title} feature={f} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  feature,
  index,
}: {
  feature: { icon: React.ElementType; title: string; desc: string };
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = feature.icon;
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group flex gap-6 lg:gap-8 py-8 lg:py-10 border-t border-ink-700 first:border-t-0`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="shrink-0 w-12 h-12 rounded-full border border-ink-700 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-cream-50 group-hover:border-accent transition-all duration-500">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-display text-2xl lg:text-3xl font-normal">
          {feature.title}
        </h3>
        <p className="mt-2 text-cream-50/65 leading-relaxed max-w-lg">
          {feature.desc}
        </p>
      </div>
    </div>
  );
}
