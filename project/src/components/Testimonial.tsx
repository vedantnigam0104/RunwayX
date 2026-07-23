import { useReveal } from '@/hooks/useReveal';
import { Quote } from 'lucide-react';

export default function Testimonial() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="studio" className="bg-cream-50 py-24 lg:py-36">
      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-[1100px] px-6 lg:px-10`}
      >
        <Quote className="w-10 h-10 text-accent" strokeWidth={1.2} />
        <blockquote className="mt-8 font-display font-light text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tightest text-ink-900 text-balance">
          “We staffed an entire campaign — photographer, three models, a
          stylist, and a makeup artist — in under 48 hours. RUNWAYX collapsed
          what used to take two weeks of phone calls into one afternoon.”
        </blockquote>
        <div className="mt-10 flex items-center gap-4">
          <img
            src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=200"
            alt="Lena Okafor"
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <p className="font-display text-lg text-ink-900">Lena Okafor</p>
            <p className="text-sm text-ink-500">Creative Director, Maison Vela</p>
          </div>
        </div>
      </div>
    </section>
  );
}
