import { ArrowUpRight, Play } from "lucide-react";

export default function HeroContent() {
  return (
    <div className="relative z-20 flex h-full items-center">
      <div className="mx-auto w-full max-w-[1500px] px-8 lg:px-16">

        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#C89B3C]" />

          <span className="text-xs uppercase tracking-[0.35em] text-white/70">
            The Future of Fashion & Creative Collaboration
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-[950px] leading-[0.88]">

          <span className="block text-white font-light text-[4rem] md:text-[6rem] xl:text-[8rem]">
            Where Fashion
          </span>

          <span className="block text-white font-light text-[4rem] md:text-[6rem] xl:text-[8rem]">
            Meets
            <span className="ml-5 italic text-[#C89B3C]">
              Talent.
            </span>
          </span>

        </h1>

        {/* Description */}

        <p className="mt-10 max-w-[600px] text-lg leading-8 text-white/75">

          RunwayX connects fashion designers, photographers,
          models, brands, production houses and creative
          professionals into one premium ecosystem built for
          collaboration, hiring and inspiration.

        </p>

        {/* Buttons */}

        <div className="mt-14 flex flex-wrap gap-5">

          <button className="group flex items-center gap-3 rounded-full bg-white px-9 py-4 text-black transition hover:bg-[#C89B3C]">

            Join Free

            <ArrowUpRight
              className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              size={18}
            />

          </button>

          <button className="group flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-9 py-4 text-white backdrop-blur-xl transition hover:border-white/50">

            <Play size={18} />

            Watch Showreel

          </button>

        </div>

        {/* Stats */}

        <div className="mt-24 flex flex-wrap gap-14">

          <Stat number="25K+" label="Creative Talent" />

          <Stat number="8K+" label="Projects" />

          <Stat number="120+" label="Countries" />

        </div>

      </div>
    </div>
  );
}

function Stat({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div>

      <h3 className="text-5xl font-light text-white">

        {number}

      </h3>

      <p className="mt-2 uppercase tracking-[0.25em] text-xs text-white/55">

        {label}

      </p>

    </div>
  );
}