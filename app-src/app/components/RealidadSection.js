import Logo from "./Logo";

export default function RealidadSection() {
  return (
    <section className="section-full flex items-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      {/* gold circle outline top-right */}
      <div
        className="absolute top-8 right-16 rounded-full"
        style={{ width: 200, height: 200, border: '2.5px solid #FF9900' }}
      />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
        {/* Left text */}
        <div>
          <Logo className="mb-8 text-4xl" />

          <h2
            className="text-black font-black mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            La realidad...
          </h2>
          <p className="text-brand-cream text-lg leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            Con el auge del Marketing en redes sociales y de la creación de contenido, cada vez se vuelve más
            común la celebración de fechas especiales del calendario anual:{' '}
            <em>Día del café, día de las RRSS, día del chocolate, día de la alegría</em>, y muchos más.
            Aún así, e irónicamente, el <strong>día del Marketing</strong> suele pasarse por alto.
          </p>

          <h2
            className="text-brand-cream font-black italic mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Por eso...
          </h2>
          <h3
            className="text-black font-black mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            Esta es la celebración del mundo del Marketing
          </h3>
          <p className="text-brand-cream text-lg leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Conmemorarmos el día internacional del Marketing (4 de noviembre) con un evento que integra a los
            diferentes profesionales del oficio en un solo encuentro: Aprendizaje, experiencia, conversaciones y
            relajo, todo en el mismo lugar, en una jornada íntima y customizada.
          </p>
        </div>

        {/* Right — calendar illustration */}
        <div className="flex flex-col items-center justify-center">
          <div
            className="relative w-64 h-72 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
            style={{ background: '#fff' }}
          >
            {/* Calendar header */}
            <div className="bg-red-600 text-white text-center py-3 font-black tracking-widest text-sm" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              NOVEMBER
            </div>
            {/* Calendar body */}
            <div className="flex-1 p-4">
              <div className="text-gray-800 font-black text-5xl leading-none mb-2">2025</div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center text-gray-500 font-bold mb-1">
                {['S','M','T','W','T','F','S'].map((d, i) => <span key={i}>{d}</span>)}
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center text-gray-700">
                {['','','','','','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30'].map((d, i) => (
                  <span
                    key={i}
                    className={`py-0.5 rounded-full ${d === '4' ? 'bg-red-600 text-white font-black' : d === '5' ? 'bg-black text-white font-black' : ''}`}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
            {/* Red pin */}
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 shadow" />
          </div>
          <p
            className="mt-4 text-brand-cream italic font-bold text-center"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.1rem' }}
          >
            Día internacional<br />del Marketing
          </p>
        </div>
      </div>
    </section>
  );
}
