import { motion } from "framer-motion";

const brands = [
  "VOGUE",
  "CHANEL",
  "DIOR",
  "GUCCI",
  "PRADA",
  "BALENCIAGA",
  "VERSACE",
  "SAINT LAURENT",
  "LOUIS VUITTON",
  "NIKE",
  "ADIDAS",
  "ZARA",
  "H&M",
  "L'ORÉAL",
];

export default function BrandScroller() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-black/30 backdrop-blur-xl py-6">

      {/* Left Fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-40 bg-gradient-to-r from-black via-black/90 to-transparent" />

      {/* Right Fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-40 bg-gradient-to-l from-black via-black/90 to-transparent" />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          duration: 28,
        }}
      >
        {[...brands, ...brands].map((brand, index) => (
          <div
            key={index}
            className="mx-12 flex items-center justify-center"
          >
            <span
              className="
              cursor-pointer
              text-xl
              md:text-2xl
              lg:text-3xl
              font-light
              tracking-[0.35em]
              uppercase
              text-white/40
              transition-all
              duration-300
              hover:text-[#C89B3C]
              hover:scale-110
              "
            >
              {brand}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}