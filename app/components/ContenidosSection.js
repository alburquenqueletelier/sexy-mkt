import Logo from "./Logo";

const topics = [
  { bold: "Marcas sustentables:", italic: "Cómo hacer Branding en tiempos de performance" },
  { bold: "Ventajas, desventajas y aprendizaje mutuo:", italic: "Marketing digital V/S Marketing de campo" },
  { bold: "Tradición y tabúes:", italic: "Marketing en industrias tradicionales y disruptivas" },
  { bold: "Radiografía a una relación:", italic: "Creadores y marcas trabajando en conjunto" },
  { bold: "Tiempos modernos:", italic: "Marketing para las nuevas audiencias y generaciones" },
];

export default function ContenidosSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* playing card emoji left */}
      <div className="absolute bottom-16 left-8 text-8xl select-none z-0">🃏</div>

      {/* outline parallelogram right */}
      <div
        className="absolute top-1/3 right-12"
        style={{
          width: 4,
          height: 220,
          borderRight: '2px solid rgba(255,251,230,0.3)',
          borderRadius: 4,
        }}
      />

      <div className="relative z-10">
        <div className="text-center mb-10">
          <h2
            className="text-black font-black"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
          >
            Algunos de los originales contenidos
          </h2>
          <p className="text-brand-cream text-lg mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
            Que se diseñarán y difundirán en total exclusiva.
          </p>
        </div>

        <div className="flex flex-col gap-4 max-w-4xl mx-auto mb-8">
          {topics.map((t, i) => (
            <div key={i} className="topic-pill">
              <p
                className="text-black text-lg"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700 }}
              >
                {t.bold} <em style={{ fontWeight: 400 }}>{t.italic}</em>
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-center text-brand-cream font-black text-2xl"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          ¡Y mucho más!
        </p>
      </div>
    </section>
  );
}
