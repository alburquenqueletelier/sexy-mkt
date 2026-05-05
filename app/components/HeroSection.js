import Logo from "./Logo";

export default function HeroSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20" style={{ background: '#FF1010' }}>
      {/* top-left dark rectangle */}
      <div className="absolute top-0 left-0 w-56 h-64 rounded-br-3xl" style={{ background: '#CC0000' }} />

      {/* ellipse outline top-left */}
      <div className="shape-circle-outline" style={{ width: 300, height: 150, top: 20, left: 120, borderColor: 'rgba(255,251,230,0.45)' }} />

      {/* cream parallelogram top-right */}
      <div
        className="absolute top-4 right-40 w-48 h-36 rounded-xl"
        style={{ background: '#FFFBE6', transform: 'skewX(-8deg)' }}
      />

      {/* right-side light red rect */}
      <div
        className="absolute top-1/3 right-0 w-40 h-52 rounded-l-2xl"
        style={{ background: 'rgba(255,80,80,0.45)' }}
      />

      {/* main content */}
      <div className="relative z-10 mt-16">
        {/* Title */}
        <div className="flex items-baseline gap-3 mb-8">
          <h1
            className="leading-none tracking-tighter text-brand-cream"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontStyle: 'italic',
              fontSize: 'clamp(5rem, 15vw, 12rem)',
            }}
          >
            SEXY / MKT
          </h1>
          <span
            className="text-brand-cream"
            style={{
              fontFamily: "'Caveat', cursive",
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 4.5rem)',
              lineHeight: 1,
            }}
          >
            fest
          </span>
        </div>

        {/* Badges row */}
        <div className="flex flex-wrap gap-3 mb-12">
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl text-brand-cream font-bold"
            style={{ background: '#0A0A0A', fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.25rem', fontStyle: 'italic' }}
          >
            <span className="text-2xl">📅</span> 05 de noviembre
          </div>
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl text-brand-cream font-bold"
            style={{ background: 'rgba(0,0,0,0.55)', fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.25rem', fontStyle: 'italic' }}
          >
            <span className="text-2xl">🕕</span> 18:00 hrs.
          </div>
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl text-brand-cream font-bold"
            style={{ background: 'rgba(0,0,0,0.45)', fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.25rem', fontStyle: 'italic' }}
          >
            <span className="text-2xl">📍</span> Sector oriente, Santiago
          </div>
        </div>
      </div>

      {/* orange circle bottom-left — BROCHURE COMERCIAL */}
      <div
        className="absolute bottom-16 left-10 w-28 h-28 rounded-full flex flex-col items-center justify-center text-center"
        style={{ background: '#FF9900' }}
      >
        <span className="text-black font-black text-xs leading-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.75rem' }}>
          BROCHURE<br />COMERCIAL
        </span>
      </div>

      {/* arrow up bottom-center */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-7xl select-none">
        ▲
      </div>
    </section>
  );
}
