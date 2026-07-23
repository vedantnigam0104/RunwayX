const ROLES = [
  'Fashion Designers',
  'Models',
  'Photographers',
  'Makeup Artists',
  'Stylists',
  'Production Houses',
  'Event Organizers',
  'Brands',
  'Agencies',
  'Creative Professionals',
];

export default function Marquee() {
  const items = [...ROLES, ...ROLES];
  return (
    <section className="bg-ink-900 text-cream-50 py-5 lg:py-6 overflow-hidden border-y border-ink-700">
      <div className="flex w-max animate-marquee edge-x">
        {items.map((r, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-display text-2xl lg:text-3xl font-light italic px-8 lg:px-12 whitespace-nowrap">
              {r}
            </span>
            <span className="text-accent text-2xl lg:text-3xl">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
