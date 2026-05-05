import Logo from "./Logo";

const details = [
  { label: "Jueves 05 de\nnoviembre" },
  { label: "200-300\nasistentes" },
  { label: "Venue TBC" },
  { label: "18:00 - 00:00" },
  { label: "After Office" },
  { label: "+ Afterparty" },
];

export default function DetallesSection() {
  return (
    <section className="section-full flex flex-col justify-center px-10 md:px-20 py-16" style={{ background: '#FF1010' }}>
      <Logo className="absolute top-8 left-10 text-3xl" />

      {/* cocktail shaker top-right */}
      <div className="absolute top-8 right-16 text-8xl select-none" style={{ fontSize: '7rem' }}>
        🍸
      </div>

      {/* orange circle bottom-left */}
      <div
        className="absolute bottom-0 left-0 rounded-tr-full"
        style={{ width: 140, height: 140, background: '#FF9900' }}
      />

      {/* cream rect bottom-right */}
      <div
        className="absolute bottom-8 right-8 w-28 h-20 rounded-xl"
        style={{ background: '#FFFBE6' }}
      />

      <div className="relative z-10">
        {/* Diamond grid */}
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {details.map((d) => (
            <div
              key={d.label}
              className="flex items-center justify-center text-center"
              style={{
                width: 180,
                height: 180,
                border: '2px solid rgba(255,251,230,0.5)',
                transform: 'rotate(45deg)',
                borderRadius: 16,
              }}
            >
              <span
                className="text-black font-black whitespace-pre-line leading-tight"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '1.1rem',
                  transform: 'rotate(-45deg)',
                  display: 'block',
                  padding: '0.5rem',
                  fontStyle: 'italic',
                }}
              >
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
