// Theme-aware illustration: a winding orbital path and a small destination star.
export function JourneyArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 340 320"
      className="hidden md:block mt-9 w-full max-w-[320px] text-primary"
      fill="none"
    >
      <defs>
        <linearGradient id="journey-horizon" x1="28" y1="252" x2="296" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity="0.02" />
          <stop offset=".48" stopColor="currentColor" stopOpacity=".22" />
          <stop offset=".78" stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".06" />
        </linearGradient>
        <linearGradient id="journey-trail" x1="43" y1="287" x2="275" y2="49" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity=".12" />
          <stop offset=".54" stopColor="currentColor" stopOpacity=".63" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".94" />
        </linearGradient>
        <radialGradient id="journey-light" cx="0" cy="0" r="1" gradientTransform="translate(255 73) rotate(132) scale(222 75)" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity=".14" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Quiet horizon echo, like the artwork on the Sliver cover. */}
      <path d="M12 283C47 65 250-28 352 18V320H12Z" fill="url(#journey-light)" />
      <path d="M8 283C65 91 207-4 349 22" stroke="url(#journey-horizon)" strokeWidth="2" />
      <path d="M20 303C93 104 215 24 357 49" stroke="currentColor" strokeOpacity=".1" />
      <path d="M-12 256C48 64 200-17 341 0" stroke="currentColor" strokeOpacity=".07" />

      {/* A deliberately imperfect route; its small waypoints suggest growth. */}
      <path d="M42 287C66 270 55 243 85 228C118 211 142 237 163 204C189 163 153 134 195 113C219 101 240 116 249 88C253 76 257 63 272 53" stroke="url(#journey-trail)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 287C81 249 122 193 163 157C205 120 243 85 272 53" stroke="currentColor" strokeDasharray="3 7" strokeOpacity=".15" strokeLinecap="round" />

      <circle cx="42" cy="287" r="4" fill="currentColor" fillOpacity=".48" />
      <circle cx="85" cy="228" r="4" fill="currentColor" fillOpacity=".72" />
      <circle cx="163" cy="204" r="6" stroke="currentColor" strokeOpacity=".48" />
      <circle cx="163" cy="204" r="2" fill="currentColor" fillOpacity=".85" />
      <circle cx="195" cy="113" r="3" fill="currentColor" fillOpacity=".82" />
      <circle cx="272" cy="53" r="18" stroke="currentColor" strokeOpacity=".14" />
      <path d="M272 39L275.7 49.3L286.5 49.8L278 56.4L280.9 67L272 60.8L263.1 67L266 56.4L257.5 49.8L268.3 49.3Z" fill="currentColor" fillOpacity=".9" />

      {/* Sparse points leave the illustration airy rather than decorative noise. */}
      <g fill="currentColor">
        <circle cx="56" cy="113" r="1.5" opacity=".22" />
        <circle cx="107" cy="55" r="1" opacity=".35" />
        <circle cx="227" cy="199" r="1.5" opacity=".28" />
        <circle cx="298" cy="157" r="1" opacity=".38" />
        <circle cx="304" cy="247" r="1.5" opacity=".13" />
      </g>
    </svg>
  );
}
