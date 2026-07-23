import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight } from 'lucide-react';

const POSTS = [
  {
    tag: 'Field Notes',
    title: 'The new atelier: how creative houses are staffing in 2025',
    img: 'https://images.pexels.com/photos/3752874/pexels-photo-3752874.jpeg?auto=compress&cs=tinysrgb&w=900',
    read: '6 min',
  },
  {
    tag: 'Talent',
    title: 'From comp card to campaign: a model’s guide to getting booked',
    img: 'https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg?auto=compress&cs=tinysrgb&w=900',
    read: '4 min',
  },
  {
    tag: 'Production',
    title: 'Anatomy of a flawless call sheet, by a showrunner who’s done 200',
    img: 'https://images.pexels.com/photos/3756766/pexels-photo-3756766.jpeg?auto=compress&cs=tinysrgb&w=900',
    read: '8 min',
  },
];

export default function Journal() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="journal" className="bg-cream py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-20`}
        >
          <div>
            <span className="text-[11px] tracking-wider2 uppercase font-medium text-accent">
              04 — The Journal
            </span>
            <h2 className="mt-5 font-display font-light text-ink-900 leading-[1.02] tracking-tightest text-4xl sm:text-5xl lg:text-6xl text-balance">
              Notes from the industry.
            </h2>
          </div>
          <a
            href="#journal"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-accent transition-colors"
          >
            Read the journal
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {POSTS.map((p, i) => (
            <PostCard key={p.title} post={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PostCard({
  post,
  index,
}: {
  post: { tag: string; title: string; img: string; read: string };
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href="#journal"
      className={`reveal ${visible ? 'is-visible' : ''} group block`}
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-200">
        <img
          src={post.img}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 text-[10px] tracking-wider2 uppercase font-medium text-cream-50 bg-ink-900/70 backdrop-blur px-3 py-1.5 rounded-full">
          {post.tag}
        </span>
      </div>
      <div className="mt-5 flex items-center justify-between text-[11px] tracking-wider2 uppercase text-ink-400 font-medium">
        <span>{post.read} read</span>
      </div>
      <h3 className="mt-3 font-display text-xl lg:text-2xl font-normal text-ink-900 leading-snug group-hover:text-accent transition-colors duration-300">
        {post.title}
      </h3>
    </a>
  );
}
