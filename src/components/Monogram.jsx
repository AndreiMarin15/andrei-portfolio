// Personal lowercase AM mark with a rising sun at the baseline.
export function Monogram({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 114 42" fill="none" className={`brand-monogram ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="5.65">
        <ellipse cx="27" cy="20.5" rx="16.7" ry="17.15" />
        <path d="M44 1.05V40.4" />
        <path d="M57 15.5C57 1.4 69.4 -1.8 75.1 6.9C78.2 11.6 79 15.3 79 21V40.4M79 18.8C79 6.2 87.4 -.25 94.3 3.1C101.7 6.7 103.2 12.3 103.2 19.2V40.4" />
      </g>
      <path fill="currentColor" d="M54.175 1.05h5.65V30.15Q57 29.1 54.175 30.15ZM0 40.35 10 39.9H106L114 40.35 106 41H10Z" />
      <path fill="var(--brand-sunrise)" d="M50.65 39.9a6.35 6.35 0 0 1 12.7 0Z" />
    </svg>
  );
}
