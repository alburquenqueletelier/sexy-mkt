import Logo from "./Logo";

const pillars = ["EXPERIENCIA", "APRENDIZAJE", "CONVERSACIONES", "RELAJO"];

export default function PilaresSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      {/* Arrow top-right */}
      <div
        className="absolute top-12 right-0 h-16 flex items-center pr-0"
        style={{ width: '45%' }}
      >
        <div
          className="w-full h-14 flex items-center justify-end pr-4 relative"
          style={{
            background: 'rgba(204,0,0,0.6)',
            clipPath: 'polygon(0 50%, 5% 0%, 100% 0%, 100% 100%, 5% 100%)',
          }}
        >
          <span className="text-brand-red text-5xl font-black">◀</span>
        </div>
      </div>

      <Logo className="mb-8 text-3xl" />

      <div className="relative z-10 flex flex-col items-center">
        <h2
          className="text-black font-black text-center mb-10"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          4 pilares fundamentales
        </h2>

        {/* Pills */}
        <div className="flex flex-wrap gap-6 justify-center mb-12">
          {pillars.map((p) => (
            <div key={p} className="pill-badge">
              <span
                className="text-brand-cream font-black italic"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)' }}
              >
                {p}
              </span>
            </div>
          ))}
        </div>

        <p
          className="text-brand-cream font-bold text-2xl text-center"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Todo en un solo lugar.
        </p>
      </div>

      {/* cream parallelogram bottom-left */}
      <div
        className="absolute bottom-8 left-8 w-36 h-44 rounded-xl z-0"
        style={{ background: '#FFFBE6', transform: 'skewX(-8deg)' }}
      />
      <div
        className="absolute bottom-8 left-4 w-20 h-44 rounded-xl z-0"
        style={{ background: '#CC0000', transform: 'skewX(-8deg)' }}
      />

      {/* sunglasses emoji bottom-right */}
      <div className="absolute bottom-8 right-16 text-9xl select-none" style={{ fontSize: '8rem' }}>
        🕶️
      </div>
    </section>
  );
}
