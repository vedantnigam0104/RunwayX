const HERO =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=80";

export default function HeroBackground() {
  return (
    <>
      <img
        src={HERO}
        className="absolute inset-0 h-full w-full object-cover scale-110"
      />

      <div className="absolute inset-0 bg-black/65" />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
    </>
  );
}