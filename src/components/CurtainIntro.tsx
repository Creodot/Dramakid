"use client";

import { useEffect, useState, type CSSProperties } from "react";

const STRIPS = 10; // vertical strips per side; they bunch up like fabric on a rail
const STRIP_VW = 50 / STRIPS;
const GATHER_VW = 7; // width of the bunched curtain at each side

/** Red velvet stage curtain that covers the page on load, then draws open from the middle. */
export function CurtainIntro() {
  const [phase, setPhase] = useState<"closed" | "open" | "done">("closed");

  useEffect(() => {
    const open = window.setTimeout(() => setPhase("open"), 500);
    const done = window.setTimeout(() => setPhase("done"), 3000);
    return () => {
      clearTimeout(open);
      clearTimeout(done);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div aria-hidden="true" data-phase={phase} className="curtain pointer-events-none fixed inset-0 z-[100]">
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
