"use client";

import { useEffect, useState } from "react";
import { Curtain, type CurtainPhase } from "./Curtain";

/** Stage curtain that covers the page on load, draws open from the middle, then slides away. */
export function CurtainIntro() {
  const [phase, setPhase] = useState<CurtainPhase | "done">("closed");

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
    <Curtain phase={phase} className="curtain-intro fixed inset-0 z-[100]" />
  );
}
