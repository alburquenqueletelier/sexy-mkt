import Logo from "./Logo";

const profiles = [
  "Students", "C-Levels", "Managers",
  "Press &\nCreators", "Seniors",
  "Consultants", "Trainees", "Juniors",
];

export default function PerfilesSection() {
  return (
    <section className="section-full flex items-center justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* dice emoji bottom-left */}
      <div className="absolute bottom-8 left-8 text-8xl select-none z-0">🎲</div>

      {/* cream circle top-right */}
      <div
        className="absolute top-1/3 right-0 rounded-full"
        style={{ width: 120, height: 120, background: '#FFFBE6', transform: 'translateX(30%)' }}
      />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <h2
            className="text-black font-black"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Para todos los perfiles<br />y seniorities:
          </h2>
          <p className="text-brand-cream text-xl mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Todos los actores clave en un solo lugar.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {profiles.map((label) => (
            <div key={label} className="circle-badge w-36 h-36 md:w-40 md:h-40">
              <span
                className="text-black font-black italic text-center leading-tight whitespace-pre-line px-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
