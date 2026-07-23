import { useReveal } from '@/hooks/useReveal';

const STATS = [
  { value: '40K+', label: 'Verified creatives' },
  { value: '120+', label: 'Cities on the map' },
  { value: '8.2K', label: 'Bookings this month' },
  { value: '94%', label: 'Rebook rate' },
];

export default function Stats() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="bg-cream py-20 lg:py-28 border-y border-ink-200">
      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-[1400px] px-6 lg:px-10`}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="text-center lg:text-left"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="font-display font-light text-5xl lg:text-7xl text-ink-900 tracking-tightest">
                {s.value}
              </p>
              <p className="mt-3 text-[11px] tracking-wider2 uppercase text-ink-500 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
