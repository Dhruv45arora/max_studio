type MarkProps = { className?: string };

export function Arrow({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      <path d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}

export function Burst({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 100 100" width="60" height="60" fill="currentColor">
      {Array.from({ length: 6 }, (_, index) => (
        <path key={index} transform={`rotate(${30 * index} 50 50)`} d="M43 0h14l-3 50 3 50H43l3-50Z" />
      ))}
    </svg>
  );
}

export function Monogram() {
  return (
    <svg aria-hidden="true" width="65" height="40" viewBox="0 0 78 46" fill="currentColor">
      <path d="M0 41 12 5h13l6 17L48 5h14L50 41H36l5-15-15 15h-3l-5-15-5 15Z" />
      <circle cx="70" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M68 11V5h2.4a1.7 1.7 0 0 1 0 3.4H68m2 0 2 2.6" fill="none" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}

export function Transport({ icon }: { icon: "play" | "pause" | "prev" | "next" | "close" }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      {icon === "play" && <path d="M6 3 21 12 6 21Z" />}
      {icon === "pause" && <path d="M5 3h5v18H5zm9 0h5v18h-5z" />}
      {icon === "close" && <path d="m5 5 14 14M5 19 19 5" fill="none" stroke="currentColor" strokeWidth="1.6" />}
      {(icon === "prev" || icon === "next") && (
        <path d="M2 12h19m-8-8 8 8-8 8" transform={icon === "prev" ? "rotate(180 12 12)" : undefined} stroke="currentColor" strokeWidth="1.5" fill="none" />
      )}
    </svg>
  );
}
