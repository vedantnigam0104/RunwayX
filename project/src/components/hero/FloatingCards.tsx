import { CheckCircle, ArrowUpRight } from "lucide-react";

const MODEL =
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80";

const CAMPAIGN =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80";

export default function FloatingCards() {
  return (
    <>
      {/* ================= RIGHT CARD ================= */}

      <div className="hidden xl:block absolute right-14 top-36 z-30 animate-float">

        <div className="w-[290px] rounded-[28px] border border-white/10 bg-white/10 backdrop-blur-2xl overflow-hidden shadow-2xl">

          <img
            src={MODEL}
            className="aspect-[3/4] object-cover w-full"
          />

          <div className="p-5">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-white text-xl">
                  Olivia Carter
                </h3>

                <p className="text-white/60 mt-1">
                  Editorial Model
                </p>

              </div>

              <CheckCircle
                className="text-[#C89B3C]"
                size={22}
              />

            </div>

            <div className="mt-6 flex justify-between">

              <div>

                <p className="text-white text-xl font-semibold">
                  127K
                </p>

                <span className="text-xs text-white/50 uppercase">
                  Followers
                </span>

              </div>

              <div>

                <p className="text-white text-xl font-semibold">
                  38
                </p>

                <span className="text-xs text-white/50 uppercase">
                  Campaigns
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= LEFT CARD ================= */}

      <div className="hidden 2xl:block absolute left-14 bottom-20 z-30 animate-float-slow">

        <div className="w-[340px] rounded-[26px] border border-white/10 bg-black/45 backdrop-blur-2xl p-4 shadow-2xl">

          <div className="flex gap-4">

            <img
              src={CAMPAIGN}
              className="w-24 h-24 rounded-xl object-cover"
            />

            <div>

              <span className="text-[#C89B3C] uppercase text-xs tracking-[0.3em]">
                Featured Campaign
              </span>

              <h3 className="mt-2 text-white text-2xl leading-tight">
                Milan Fashion Week 2026
              </h3>

              <p className="mt-2 text-white/60 text-sm">

                Production House • 18 Creatives • Live Hiring

              </p>

            </div>

          </div>

          <button className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#C89B3C] py-4 text-black font-semibold transition hover:brightness-110">

            Explore Campaign

            <ArrowUpRight
              size={18}
              className="group-hover:-translate-y-1 group-hover:translate-x-1 transition"
            />

          </button>

        </div>

      </div>
    </>
  );
}