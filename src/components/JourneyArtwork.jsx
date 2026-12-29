// A restrained graphite horizon and metallic sliver: the cover-screen visual language, not a literal timeline.
export function JourneyArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 340 320"
      className="hidden md:block mt-7 w-full max-w-[200px] opacity-75 text-primary"
      fill="none"
    >
      <defs>
        <linearGradient id="journey-metal" x1="14" y1="262" x2="285" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity=".03" />
          <stop offset=".46" stopColor="currentColor" stopOpacity=".28" />
          <stop offset=".77" stopColor="currentColor" stopOpacity=".8" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".06" />
        </linearGradient>
        <radialGradient id="journey-atmosphere" cx="0" cy="0" r="1" gradientTransform="translate(255 81) rotate(134) scale(224 72)" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity=".15" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="journey-slab" x1="79" y1="249" x2="239" y2="69" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity=".015" />
          <stop offset=".56" stopColor="currentColor" stopOpacity=".08" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".21" />
        </linearGradient>
      </defs>

      <path d="M12 306C46 105 195 9 352 32V320H12Z" fill="url(#journey-atmosphere)" />
      <path d="M12 306C46 105 195 9 352 32" stroke="url(#journey-metal)" strokeWidth="2" />
      <path d="M24 311C70 121 207 37 352 50" stroke="currentColor" strokeOpacity=".11" />
      <path d="M-4 282C33 84 181-6 337 11" stroke="currentColor" strokeOpacity=".07" />

      {/* A simple brushed-metal, angular sliver over the horizon. */}
      <path d="M83 258L234 79H270L118 258H83Z" fill="url(#journey-slab)" stroke="currentColor" strokeOpacity=".15" strokeLinejoin="miter" />
      <path d="M120 258L271 79" stroke="url(#journey-metal)" strokeWidth="1.25" />
      <path d="M70 267H119M234 79H279" stroke="currentColor" strokeOpacity=".25" />
      <path d="M100 276L252 96" stroke="currentColor" strokeOpacity=".12" strokeWidth="1" />
    </svg>
  );
}
