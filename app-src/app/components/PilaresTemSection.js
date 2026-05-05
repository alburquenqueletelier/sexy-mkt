import Logo from "./Logo";

export default function PilaresTemSection() {
  return (
    <section className="section-full flex flex-col justify-center items-center px-10 md:px-20 py-16 text-center" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* cream star top-center */}
      <div className="absolute top-10 left-1/3 text-8xl select-none" style={{ color: '#FFFBE6', fontSize: '6rem' }}>
        ★
      </div>

      {/* dark red circle top-right */}
      <div
        className="absolute top-0 right-0 rounded-bl-full"
        style={{ width: 220, height: 220, background: '#CC0000' }}
      />

      {/* outline parallelogram bottom-left */}
      <div
        className="absolute bottom-12 left-16 w-32 h-40 rounded-xl"
        style={{ border: '2px solid rgba(255,251,230,0.4)', transform: 'skewX(-8deg)' }}
      />
      <div
        className="absolute bottom-12 left-10 w-20 h-40 rounded-xl"
        style={{ background: 'rgba(204,0,0,0.5)', transform: 'skewX(-8deg)' }}
      />

      {/* diamond gem emoji bottom-right */}
      <div className="absolute bottom-8 right-16 text-8xl select-none" style={{ fontSize: '7rem' }}>
        💎
      </div>

      <div className="relative z-10 max-w-3xl">
        <h2
          className="text-black font-black mb-6"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
        >
          Juntos con otros grandes pilares temáticos
        </h2>
        <p
          className="text-brand-cream font-black italic leading-relaxed"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 2rem)' }}
        >
          INNOVACIÓN{" "}
          <span style={{ color: '#FF9900' }}>✦</span>{" "}
          MKT INTELIGENTE{" "}
          <span style={{ color: '#FF9900' }}>✦</span>{" "}
          IDENTIDAD DE MARCA
          <br />
          ARTE Y ORIGINALIDAD{" "}
          <span style={{ color: '#FF9900' }}>✦</span>{" "}
          IMPACTO SOCIAL
        </p>
      </div>
    </section>
  );
}
