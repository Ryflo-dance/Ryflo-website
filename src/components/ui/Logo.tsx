import { cn } from "@/lib/format";

/**
 * Ryflo wordmark.
 * TODO(Ryana): the official logo file was not in the supplied folder. Drop it at
 * /public/assets/brand/ryflo-logo.svg and set OFFICIAL_LOGO below — the rest of the
 * site picks it up automatically.
 */
const OFFICIAL_LOGO: string | null = null; // e.g. "/assets/brand/ryflo-logo.svg"

export function Logo({ className, title = "Ryflo" }: { className?: string; title?: string }) {
  if (OFFICIAL_LOGO) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={OFFICIAL_LOGO} alt={title} className={cn("h-auto", className)} />;
  }
  return (
    <span role="img" aria-label={title} className={cn("relative inline-flex items-baseline leading-none", className)}>
      <span className="font-serif text-[1em] font-medium italic tracking-[-0.04em]">Ryf</span>
      {/* A tilted hoop orbits “lo”: its far half passes behind the letters, its near half in front. */}
      <span className="relative isolate inline-block font-serif text-[1em] font-medium italic tracking-[-0.04em]">
        <HoopArc half="back" />
        <span className="relative z-[1]">lo</span>
        <HoopArc half="front" />
      </span>
    </span>
  );
}

function HoopArc({ half }: { half: "back" | "front" }) {
  const front = half === "front";
  const id = `logo-holo-${half}`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      className={cn(
        "pointer-events-none absolute left-[44%] top-[55%] w-[1.22em] -translate-x-1/2 -translate-y-1/2 -rotate-[12deg] overflow-visible",
        front ? "z-[2]" : "z-0 opacity-70",
      )}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#ff7fbf" />
          <stop offset=".35" stopColor="#a58cff" />
          <stop offset=".65" stopColor="#5fd0e6" />
          <stop offset="1" stopColor="#ff7fbf" />
        </linearGradient>
      </defs>
      <path
        d={front ? "M97 20 A47 12 0 0 1 3 20" : "M3 20 A47 12 0 0 1 97 20"}
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth={front ? 5 : 4}
        strokeLinecap="round"
      />
      {front && <path d="M80 28.5 A47 12 0 0 1 40 31.8" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  );
}
