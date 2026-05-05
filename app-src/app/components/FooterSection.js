export default function FooterSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      {/* top-left dark rectangle */}
      <div className="absolute top-0 left-0 w-48 h-52 rounded-br-3xl" style={{ background: '#CC0000' }} />

      {/* ellipse outline top-left */}
      <div
        className="absolute top-8 left-24 rounded-full"
        style={{ width: 280, height: 140, border: '2px solid rgba(255,251,230,0.4)' }}
      />

      {/* cream parallelogram top-right */}
      <div
        className="absolute top-4 right-40 w-44 h-32 rounded-xl"
        style={{ background: '#FFFBE6', transform: 'skewX(-8deg)' }}
      />

      {/* right light rect */}
      <div
        className="absolute top-1/3 right-0 w-36 h-48 rounded-l-2xl"
        style={{ background: 'rgba(255,80,80,0.4)' }}
      />

      {/* orange circle bottom-left */}
      <div
        className="absolute bottom-12 left-10 w-28 h-28 rounded-full"
        style={{ background: '#FF9900' }}
      />

      {/* arrow up bottom-center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-7xl text-black select-none">
        ▲
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center gap-6">
        {/* Title */}
        <div className="flex items-baseline gap-3">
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

        <p
          className="text-black font-black italic text-3xl"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          ¡Muchas gracias!
        </p>
      </div>
    </section>
  );
}
