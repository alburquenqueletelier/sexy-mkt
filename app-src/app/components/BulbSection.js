import Logo from "./Logo";

const audience = [
  "Profesionales de MKT",
  "Creativos y publicistas",
  "Consultores e independientes",
  "Hombres y mujeres +25",
  "Ávidos a tendencias y lanzamientos",
];

export default function BulbSection() {
  return (
    <section className="section-full flex" style={{ background: '#FF1010' }}>
      {/* Left half — red */}
      <div className="flex-1 flex flex-col justify-center px-10 md:px-16 py-16 relative">
        <Logo className="mb-8 text-3xl" />

        {/* top-right orange triangle accent */}
        <div
          className="absolute top-0 right-0 w-24 h-16"
          style={{ background: '#CC0000', clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
        />

        <h2
          className="text-black font-black mb-3"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
        >
          ¡Nos acompaña un gran aliado!
        </h2>
        <p className="text-brand-cream text-lg mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          <strong>Bulb! Marketing Magazine</strong> es media partner del evento en prensa especializada.
        </p>

        {/* Stats */}
        <div className="flex gap-12 mb-8">
          <div>
            <p className="text-black font-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
              15K
            </p>
            <p className="text-black font-black text-xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Lectores
            </p>
          </div>
          <div>
            <p className="text-black font-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
              3.5K
            </p>
            <p className="text-black font-black text-xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Seguidores
            </p>
          </div>
        </div>

        <ul className="flex flex-col gap-2">
          {audience.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span style={{ color: '#FF9900', fontSize: '1rem' }}>✦</span>
              <span className="text-brand-cream font-black italic text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* orange semicircle bottom-left */}
        <div
          className="absolute bottom-0 left-0 rounded-tr-full"
          style={{ width: 100, height: 100, background: '#FF9900' }}
        />
      </div>

      {/* Right half — white, magazine cover mockup */}
      <div
        className="flex-1 flex flex-col items-center justify-center gap-6 py-16 px-10"
        style={{ background: '#fff' }}
      >
        {/* BULB! logo */}
        <div
          className="flex items-center justify-center rounded-sm px-6 py-3"
          style={{ background: '#fff', border: '3px solid #0A0A0A' }}
        >
          <span className="font-black text-5xl tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#0A0A0A' }}>
            B<span className="inline-block w-8 h-8 rounded-full border-4 border-black align-middle mx-0.5" style={{ marginBottom: 2 }} />LB!
          </span>
        </div>

        <div className="text-center">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest" style={{ fontFamily: "'Inter', sans-serif" }}>
            Marketing Magazine
          </p>
          <p className="text-gray-400 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
            40 años de Megatime · World Press Photo of the year 2025
          </p>
          <p className="text-gray-400 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            Lo que Cannes Lions nos enseñó este 2025
          </p>
        </div>
      </div>
    </section>
  );
}
