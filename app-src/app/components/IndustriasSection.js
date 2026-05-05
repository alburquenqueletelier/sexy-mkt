import Logo from "./Logo";

const industries = [
  { label: "StartUp &\nTech", pos: "top-16 left-1/4" },
  { label: "Corporate\nMKT", pos: "top-8 left-1/2 -translate-x-1/2" },
  { label: "Design &\nCreativity", pos: "top-16 right-1/4" },
  { label: "Influence", pos: "top-1/2 left-16 -translate-y-1/2" },
  { label: "Digital\nMKT", pos: "top-1/2 right-24 -translate-y-1/2" },
  { label: "Luxury\nGoods", pos: "bottom-20 left-1/4" },
  { label: "Media & PR", pos: "bottom-12 left-1/2 -translate-x-1/2" },
  { label: "Advertising", pos: "bottom-20 right-1/4" },
];

export default function IndustriasSection() {
  return (
    <section className="section-full flex items-center justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* Orange star + perfume emoji — left */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-0">
        <span style={{ fontSize: '5rem' }}>⭐</span>
        <span style={{ fontSize: '6rem' }}>🧴</span>
      </div>

      {/* right border rect */}
      <div
        className="absolute top-1/4 right-0 w-32 h-52 rounded-l-3xl"
        style={{ border: '2px solid rgba(255,251,230,0.3)' }}
      />

      {/* Center grid */}
      <div className="relative z-10 w-full max-w-5xl">
        {/* Center text */}
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <h2
            className="text-black font-black"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Para profesionales de<br />todas las veredas del Marketing:
          </h2>
          <p className="text-brand-cream text-xl mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Todos los actores clave en un solo lugar.
          </p>
        </div>

        {/* Circles grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {industries.map(({ label }) => (
            <div
              key={label}
              className="circle-badge w-36 h-36 md:w-40 md:h-40"
            >
              <span
                className="text-black font-black italic text-center leading-tight whitespace-pre-line px-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
