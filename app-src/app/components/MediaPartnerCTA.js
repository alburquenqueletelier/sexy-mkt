import Logo from "./Logo";

export default function MediaPartnerCTA() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* dark rect top-right */}
      <div
        className="absolute top-0 right-0 w-64 h-40 rounded-bl-3xl"
        style={{ background: '#CC0000' }}
      />

      {/* balloon emoji left */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 text-8xl select-none" style={{ fontSize: '8rem' }}>
        🎈
      </div>

      {/* ellipse outline bottom-left */}
      <div
        className="absolute bottom-12 left-1/4 rounded-full"
        style={{ width: 380, height: 130, border: '2px solid rgba(255,251,230,0.35)' }}
      />

      {/* orange arrow bottom-right */}
      <div className="absolute bottom-12 right-8 flex items-center gap-0">
        <div style={{ width: 180, height: 56, background: '#FF9900', borderRadius: '4px 0 0 4px' }} />
        <div style={{
          width: 0,
          height: 0,
          borderTop: '28px solid transparent',
          borderBottom: '28px solid transparent',
          borderLeft: '40px solid #FF9900',
        }} />
      </div>

      <div className="relative z-10 ml-40 md:ml-64">
        <h2
          className="text-black font-black mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 5vw, 4.5rem)', letterSpacing: '-0.01em' }}
        >
          ¡SÚMATE COMO MEDIA PARTNER!
        </h2>
        <p
          className="text-brand-cream font-bold text-2xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Y sé parte de la cobertura oficial del evento.
        </p>
        <a
          href="mailto:contacto@sexymktfest.cl"
          className="inline-block mt-8 px-8 py-4 rounded-xl font-black text-xl text-brand-cream hover:opacity-90 transition-opacity"
          style={{
            background: '#0A0A0A',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '1.5rem',
            fontStyle: 'italic',
          }}
        >
          CONTACTAR AHORA →
        </a>
      </div>
    </section>
  );
}
