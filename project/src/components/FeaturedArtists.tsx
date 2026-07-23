import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight, MapPin, Users, BadgeCheck } from 'lucide-react';

type Artist = {
  name: string;
  role: string;
  location: string;
  followers: string;
  img: string;
  accent: string;
};

const ARTISTS: Artist[] = [
  {
    name: 'Amara Lior',
    role: 'Model',
    location: 'Paris, FR',
    followers: '128K',
    img: 'https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg?auto=compress&cs=tinysrgb&w=1000',
    accent: 'Editorial · Runway',
  },
  {
    name: 'Kenji Watanabe',
    role: 'Photographer',
    location: 'Tokyo, JP',
    followers: '94K',
    img: 'https://images.pexels.com/photos/2587116/pexels-photo-2587116.jpeg?auto=compress&cs=tinysrgb&w=1000',
    accent: 'Studio · Street',
  },
  {
    name: 'Noor Haddad',
    role: 'Stylist',
    location: 'Milan, IT',
    followers: '76K',
    img: 'https://images.pexels.com/photos/3992876/pexels-photo-3992876.jpeg?auto=compress&cs=tinysrgb&w=1000',
    accent: 'Editorial · Celebrity',
  },
  {
    name: 'Sofia Marchetti',
    role: 'Fashion Designer',
    location: 'Florence, IT',
    followers: '211K',
    img: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1000',
    accent: 'Atelier · Couture',
  },
  {
    name: 'Dario Mensah',
    role: 'Makeup Artist',
    location: 'London, UK',
    followers: '63K',
    img: 'https://images.pexels.com/photos/3752874/pexels-photo-3752874.jpeg?auto=compress&cs=tinysrgb&w=1000',
    accent: 'Beauty · Editorial',
  },
];

export default function FeaturedArtists() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="artists" className="bg-cream py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 lg:mb-20`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] tracking-wider2 uppercase font-medium text-accent">
              03 — Featured Talent
            </span>
            <h2 className="mt-5 font-display font-light text-ink-900 leading-[1.02] tracking-tightest text-4xl sm:text-5xl lg:text-6xl text-balance">
              The names defining the season.
            </h2>
          </div>
          <a
            href="#artists"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-accent transition-colors"
          >
            Browse all talent
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Artist grid: first card is featured (spans 2 rows on lg) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ARTISTS.map((a, i) => (
            <ArtistCard key={a.name} artist={a} index={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArtistCard({
  artist,
  index,
  featured,
}: {
  artist: Artist;
  index: number;
  featured: boolean;
}) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href="#artists"
      className={`reveal ${visible ? 'is-visible' : ''} group relative flex flex-col overflow-hidden rounded-2xl bg-ink-900 ${
        featured ? 'sm:col-span-2 lg:row-span-2' : ''
      }`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px]' : 'aspect-[4/5]'}`}>
        <img
          src={artist.img}
          alt={artist.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />

        {/* Verified badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-cream-50/15 px-3 py-1.5 backdrop-blur-md">
          <BadgeCheck className="h-3.5 w-3.5 text-accent" />
          <span className="text-[10px] tracking-wider2 uppercase font-medium text-cream-50">
            Verified
          </span>
        </div>

        {/* Followers pill */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-ink-900/60 px-3 py-1.5 backdrop-blur-md">
          <Users className="h-3 w-3 text-cream-50/70" />
          <span className="text-[11px] font-medium text-cream-50">{artist.followers}</span>
        </div>

        {/* Accent tag (reveals on hover) */}
        <div className="absolute bottom-4 left-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-[10px] tracking-wider2 uppercase font-medium text-cream-50/70">
            {artist.accent}
          </span>
        </div>
      </div>

      {/* Info bar */}
      <div className="relative flex items-center justify-between gap-3 bg-cream-50 px-5 py-4">
        <div className="min-w-0">
          <h3 className={`font-display font-normal text-ink-900 leading-tight ${featured ? 'text-2xl lg:text-3xl' : 'text-lg'}`}>
            {artist.name}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-ink-500">
            <span className="text-sm font-medium text-accent">{artist.role}</span>
            <span className="h-1 w-1 rounded-full bg-ink-300" />
            <span className="flex items-center gap-1 text-xs">
              <MapPin className="h-3 w-3" />
              {artist.location}
            </span>
          </div>
        </div>

        {/* Portfolio button */}
        <span className="group/btn flex shrink-0 items-center gap-1.5 rounded-full border border-ink-200 bg-cream-50 px-4 py-2.5 text-xs font-medium text-ink-800 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-cream-50">
          Portfolio
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
