import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight } from 'lucide-react';

type Role = {
  name: string;
  tag: string;
  desc: string;
  img: string;
  meta: string;
  /** grid span on large screens */
  span: string;
  /** aspect ratio class */
  aspect: string;
};

const ROLES: Role[] = [
  {
    name: 'Designers',
    tag: 'Atelier',
    desc: 'Showcase collections, source collaborators, and get discovered by houses and buyers.',
    img: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1400',
    meta: '12.4k profiles',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/11]',
  },
  {
    name: 'Models',
    tag: 'Talent',
    desc: 'Build a living comp card, manage bookings, and sign with agencies on your terms.',
    img: 'https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg?auto=compress&cs=tinysrgb&w=1200',
    meta: '9.8k profiles',
    span: 'lg:col-span-5',
    aspect: 'aspect-[16/11]',
  },
  {
    name: 'Photographers',
    tag: 'Image',
    desc: 'Publish editorial work, book shoots, and build a verified creative reputation.',
    img: 'https://images.pexels.com/photos/2587116/pexels-photo-2587116.jpeg?auto=compress&cs=tinysrgb&w=1200',
    meta: '6.1k profiles',
    span: 'lg:col-span-5',
    aspect: 'aspect-[5/4]',
  },
  {
    name: 'Stylists & MUA',
    tag: 'Chair',
    desc: 'Run your chair like a studio — bookings, look archives, and on-call availability.',
    img: 'https://images.pexels.com/photos/3992876/pexels-photo-3992876.jpeg?auto=compress&cs=tinysrgb&w=1200',
    meta: '4.7k profiles',
    span: 'lg:col-span-7',
    aspect: 'aspect-[5/4]',
  },
  {
    name: 'Production Houses',
    tag: 'Crew',
    desc: 'Crew up in minutes. Post a brief, receive verified talent, and run the call sheet.',
    img: 'https://images.pexels.com/photos/3756766/pexels-photo-3756766.jpeg?auto=compress&cs=tinysrgb&w=1400',
    meta: '1.2k houses',
    span: 'lg:col-span-8',
    aspect: 'aspect-[16/10]',
  },
  {
    name: 'Brands & Agencies',
    tag: 'Discovery',
    desc: 'Discover talent by fit, campaign history, and availability — then book directly.',
    img: 'https://images.pexels.com/photos/3752874/pexels-photo-3752874.jpeg?auto=compress&cs=tinysrgb&w=1000',
    meta: '880 agencies',
    span: 'lg:col-span-4',
    aspect: 'aspect-[16/10]',
  },
];

export default function Network() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="network" className="bg-cream-50 py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Section header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] tracking-wider2 uppercase font-medium text-accent">
              02 — The Network
            </span>
            <h2 className="mt-5 font-display font-light text-ink-900 leading-[1.02] tracking-tightest text-4xl sm:text-5xl lg:text-6xl text-balance">
              Every role in fashion, on one verified network.
            </h2>
          </div>
          <p className="max-w-sm text-ink-600 text-base lg:text-[17px] leading-relaxed">
            From the atelier to the front row, RUNWAYX connects the people who
            make fashion happen — with the trust, tools, and visibility to
            actually work together.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {ROLES.map((r, i) => (
            <RoleCard key={r.name} role={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleCard({ role, index }: { role: Role; index: number }) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href="#network"
      className={`reveal ${visible ? 'is-visible' : ''} group relative block overflow-hidden rounded-2xl bg-ink-900 ${role.span} ${role.aspect}`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      {/* Image */}
      <img
        src={role.img}
        alt={role.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      {/* Base grade */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/15 to-ink-900/25 transition-opacity duration-500 group-hover:from-ink-900/90" />
      {/* Hover sheen */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <div className="absolute -inset-y-2 -left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-cream-50/15 to-transparent blur-md" />
      </div>

      {/* Top row: tag + index */}
      <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
        <span className="rounded-full bg-cream-50/15 px-3 py-1.5 text-[10px] tracking-wider2 uppercase font-medium text-cream-50 backdrop-blur-md">
          {role.tag}
        </span>
        <span className="font-display text-sm text-cream-50/60">
          0{index + 1}
        </span>
      </div>

      {/* Bottom content — slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
        <div className="flex items-end justify-between gap-4">
          <div className="overflow-hidden">
            <h3 className="font-display text-2xl lg:text-3xl font-normal text-cream-50 translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
              {role.name}
            </h3>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream-50/30 text-cream-50 transition-all duration-500 group-hover:bg-accent group-hover:border-accent">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Reveal-on-hover meta + description */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-50/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {role.desc}
            </p>
            <p className="mt-3 text-[10px] tracking-wider2 uppercase font-medium text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {role.meta}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}
