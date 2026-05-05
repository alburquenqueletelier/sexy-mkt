import Logo from "./Logo";

export default function MediaKitSection() {
  return (
    <section className="section-full flex flex-col justify-center items-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* circle outline top-right */}
      <div
        className="absolute top-8 right-16 rounded-full"
        style={{ width: 220, height: 220, border: '2px solid rgba(255,251,230,0.35)' }}
      />

      {/* orange parallelogram left */}
      <div
        className="absolute left-16 top-1/2 -translate-y-1/2 w-36 h-44 rounded-xl"
        style={{ background: '#FF9900', transform: 'skewX(-8deg) translateY(-50%)' }}
      />
      {/* red circle behind it */}
      <div
        className="absolute left-4 top-2/3 w-24 h-24 rounded-full"
        style={{ background: '#CC0000' }}
      />

      {/* magazine emoji */}
      <div className="absolute top-1/4 right-24 text-8xl select-none" style={{ fontSize: '9rem', transform: 'rotate(-15deg)' }}>
        📖
      </div>

      {/* arrow right bottom */}
      <div
        className="absolute bottom-10 right-0 h-14 flex items-center"
        style={{ width: '40%' }}
      >
        <div
          className="w-full h-14"
          style={{
            background: '#CC0000',
            clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)',
          }}
        />
      </div>

      <div className="relative z-10 text-center">
        <h2
          className="text-black font-black mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.02em' }}
        >
          MEDIA KIT
        </h2>
        <p
          className="text-brand-cream font-bold text-2xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Nuestro público y convocatoria.
        </p>
      </div>
    </section>
  );
}
