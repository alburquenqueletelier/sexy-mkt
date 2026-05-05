export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-baseline gap-1 ${className}`}>
      <span
        className="font-display font-black italic text-brand-cream leading-none tracking-tight"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        SEXY / MKT
      </span>
      <span
        className="text-brand-cream leading-none"
        style={{ fontFamily: "'Caveat', cursive", fontWeight: 700 }}
      >
        fest
      </span>
    </div>
  );
}
