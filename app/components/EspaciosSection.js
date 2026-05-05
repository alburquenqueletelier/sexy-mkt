import Logo from "./Logo";

const spaces = [
  {
    name: "Main Stage",
    desc: "Charlas, paneles y discusiones sobre los temas que marcan la pauta y contingencia del Marketing.",
  },
  {
    name: "Roundtables",
    desc: "Jóvenes líderes del Marketing: Un espacio íntimo y cercano de testimonios con referentes sub35.",
    descBold: "Jóvenes líderes del Marketing:",
  },
  {
    name: "Experience Room",
    desc: "Un espacio para marcas que quieran crear intervenciones de alto impacto y promover el Marketing de campo.",
  },
  {
    name: "Sexy Bar",
    desc: "Un after-office always-on exclusivo para que los asistentes al evento disfruten y compartan con las mejores marcas.",
  },
];

export default function EspaciosSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* camera emoji top-right */}
      <div className="absolute top-8 right-16 text-8xl select-none">📷</div>

      <div className="relative z-10">
        <div className="text-center mb-10">
          <h2
            className="text-black font-black"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            4 increíbles espacios
          </h2>
          <p className="text-brand-cream text-xl mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
            Que fomentan el sentido, contenido y experiencia.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {spaces.map((s) => (
            <div key={s.name} className="content-card">
              <h3
                className="text-brand-cream font-black italic mb-3 text-xl"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.4rem' }}
              >
                {s.name}
              </h3>
              <p className="text-brand-cream text-base leading-snug" style={{ fontFamily: "'Inter', sans-serif" }}>
                {s.descBold && <strong>{s.descBold} </strong>}
                {s.descBold ? s.desc.replace(s.descBold, '') : s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA bottom bar */}
        <div
          className="rounded-2xl px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 ml-auto"
          style={{ background: 'rgba(0,0,0,0.55)', maxWidth: '70%' }}
        >
          <p
            className="text-brand-cream font-bold text-xl"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.5rem' }}
          >
            ¿Quieres tener un espacio propio a tu nombre?
          </p>
          <a
            href="mailto:contacto@sexymktfest.cl"
            className="text-brand-cream font-black text-2xl italic hover:text-brand-orange transition-colors"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontStyle: 'italic' }}
          >
            ¡CONVERSEMOS!
          </a>
        </div>
      </div>

      {/* cream arrow bottom-left */}
      <div className="absolute bottom-8 left-8 text-7xl select-none" style={{ color: '#FFFBE6', transform: 'rotate(180deg) scaleY(-1)' }}>
        ➡
      </div>
    </section>
  );
}
