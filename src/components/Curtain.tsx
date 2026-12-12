import type { CSSProperties } from "react";

const STRIPS = 10; // vertical strips per side; they bunch up like fabric on a rail
const STRIP_VW = 50 / STRIPS;
const GATHER_VW = 7; // width of the bunched curtain at each side

export type CurtainPhase = "closed" | "open";

/** Red velvet stage curtain in two halves that gather from the middle out to the sides when opened. */
export function Curtain({
  phase,
  className,
}: {
  phase: CurtainPhase;
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      data-phase={phase}
      className={`curtain pointer-events-none ${className}`}
    >
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`curtain-side curtain-side-${side}`}>
          {Array.from({ length: STRIPS }, (_, i) => {
            // i = 0 is the outer edge; strips nearer the seam travel further and start first.
            const left = i * STRIP_VW;
            const style = {
              "--left": `${left}vw`,
              "--tx": `${(i * GATHER_VW) / STRIPS - left}vw`,
              "--delay": `${(STRIPS - 1 - i) * 35}ms`,
            } as CSSProperties;
            return <span key={i} className="curtain-strip" style={style} />;
          })}
        </div>
      ))}
    </div>
  );
}
