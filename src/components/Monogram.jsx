// A compact, single-stroke AM mark: no badge, enclosing circle or decorative tile.
export function Monogram({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 24" fill="none" className={className}>
      <path d="M2 21 10.2 3l8.2 18M5.1 14h10.2M18.4 21V3l6 8.4L30 3v18"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
