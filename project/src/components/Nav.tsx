import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Discover", href: "#discover" },
  { label: "Artists", href: "#artists" },
  { label: "Events", href: "#events" },
  { label: "Production", href: "#production" },
  { label: "Magazine", href: "#journal" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);

    scroll();

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl bg-black/45 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1600px] mx-auto px-8 lg:px-16">

        <div className="h-24 flex items-center justify-between">

          <a href="/" className="group">

            <h1 className="font-black tracking-tight text-3xl text-white">

              RUNWAY
              <span className="text-yellow-400 group-hover:text-yellow-300 transition-colors">
                X
              </span>

            </h1>

          </a>

          <div className="hidden lg:flex items-center gap-12">

            {LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-white/80 hover:text-white transition-all duration-300 text-sm uppercase tracking-[0.18em]
                after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0
                after:bg-yellow-400 after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}

          </div>

          <div className="hidden lg:flex items-center gap-4">

            <button className="text-white/80 hover:text-white transition">
              Login
            </button>

            <button
              className="rounded-full
              border border-yellow-400
              px-6
              py-3
              text-sm
              font-semibold
              uppercase
              tracking-widest
              text-yellow-300
              hover:bg-yellow-400
              hover:text-black
              transition-all
              duration-300
              flex
              items-center
              gap-2"
            >
              Join Free

              <ArrowUpRight className="w-4 h-4"/>

            </button>

          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X/> : <Menu/>}
          </button>

        </div>

        {open && (

          <div className="lg:hidden py-8 flex flex-col gap-6 bg-black/80 backdrop-blur-xl rounded-3xl mb-6 px-8">

            {LINKS.map((item)=>(
              <a
                key={item.label}
                href={item.href}
                className="text-white text-xl"
              >
                {item.label}
              </a>
            ))}

            <button className="rounded-full bg-yellow-400 text-black py-4 font-semibold">

              Join Free

            </button>

          </div>

        )}

      </nav>

    </header>
  );
}