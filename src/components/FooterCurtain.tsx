"use client";

import { useEffect, useRef, useState } from "react";
import { Curtain, type CurtainPhase } from "./Curtain";

/** Stage curtain over the footer band: closed until the band scrolls into view, then opens and stays gathered at the sides. */
export function FooterCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<CurtainPhase>("closed");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setPhase("open"), 250);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20">
      <Curtain phase={phase} className="curtain-footer absolute inset-0" />
    </div>
  );
}
