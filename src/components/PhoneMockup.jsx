import Image from "next/image";

export function PhoneMockup({ project, previewLoaded = true, previewError = false, onLoad, onError, expanded = false }) {
  return (
    <div className="absolute inset-0 isolate grid place-items-center overflow-hidden bg-gradient-to-br from-secondary via-card to-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-10%] bottom-[-38%] h-[90%] rounded-[50%] border border-primary/15 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="relative flex h-[calc(100%-24px)] max-h-[590px] aspect-[620/1310] flex-col border border-slate-400/70 bg-zinc-950 p-[4px] sm:p-[5px] shadow-[0_12px_32px_rgba(0,0,0,.35),inset_0_0_0_1px_rgba(255,255,255,.18)]" style={{ borderRadius: "16% / 7.5%" }}>
        <span aria-hidden="true" className="absolute -left-[2px] top-[22%] h-[10%] w-[2px] rounded-l-sm bg-slate-400/80" />
        <span aria-hidden="true" className="absolute -right-[2px] top-[32%] h-[13%] w-[2px] rounded-r-sm bg-slate-400/80" />
        <div className="relative flex-1 w-full bg-zinc-950 overflow-hidden" style={{ borderRadius: "14.5% / 6.8%" }}>
          {!previewLoaded && !previewError && <div className="absolute inset-0 grid place-items-center text-[10px] text-slate-200 text-center" role="status">Loading…</div>}
          {previewError && <div className="absolute inset-0 grid place-items-center p-2 text-[10px] text-slate-200 text-center" role="alert">Preview unavailable.</div>}
          <Image
            src={project.image}
            alt={project.imageAlt ?? "Original Starpay App screenshot"}
            fill
            unoptimized
            loading={expanded ? "eager" : "lazy"}
            onLoad={onLoad}
            onError={onError}
            className={`object-contain transition-opacity duration-200 ${previewLoaded ? "opacity-100" : "opacity-0"}`}
            sizes="(max-width: 768px) 50vw, 360px"
          />
        </div>
      </div>
    </div>
  );
}
