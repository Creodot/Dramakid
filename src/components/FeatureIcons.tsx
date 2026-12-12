import type { ReactNode } from "react";

/** Looping animated icons for the "what they learn" list. Motion lives in globals.css (.ficon-*). */

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="ficon size-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function SpeechIcon() {
  return (
    <Svg>
      <g className="ficon-megaphone">
        <path d="M5 13.5h4.5L18 8v16l-8.5-5.5H5z" fill="currentColor" fillOpacity={0.15} />
        <path d="M9.5 18.5 11.5 25" />
      </g>
      <path className="ficon-wave" d="M21.5 13q2 3 0 6" />
      <path className="ficon-wave" d="M24.5 10.5q4 5.5 0 11" />
      <path className="ficon-wave" d="M27.5 8q6 8 0 16" />
    </Svg>
  );
}

function MovementIcon() {
  return (
    <Svg>
      <g className="ficon-dancer">
        <circle cx="16" cy="6" r="2.6" fill="currentColor" />
        <path d="M16 9.5v8.5" />
        <path className="ficon-arm-l" d="M16 11.5 10 8" />
        <path className="ficon-arm-r" d="M16 11.5 22 8" />
        <path className="ficon-leg-l" d="m16 18-4 8" />
        <path className="ficon-leg-r" d="m16 18 4.5 7.5" />
      </g>
      <path className="ficon-swoosh" d="M5 22q2-1 3 1" />
      <path className="ficon-swoosh ficon-swoosh-2" d="M27 13q-2-1-3 1" />
    </Svg>
  );
}

function ImprovIcon() {
  return (
    <Svg>
      <path
        className="ficon-bulb"
        d="M16 6.5a6.5 6.5 0 0 1 4 11.6c-.8.7-1.3 1.6-1.3 2.7v.7h-5.4v-.7c0-1.1-.5-2-1.3-2.7A6.5 6.5 0 0 1 16 6.5z"
      />
      <path d="M13.5 24.5h5M14.5 27.5h3" />
      <path className="ficon-filament" d="M14.5 16.5 16 14l1.5 2.5" />
      <g className="ficon-rays">
        <path className="ficon-ray" d="M16 1.5v1.8" />
        <path className="ficon-ray" d="m23.8 4.7-1.3 1.3" />
        <path className="ficon-ray" d="M27 12.5h-1.8" />
        <path className="ficon-ray" d="M5 12.5h1.8" />
        <path className="ficon-ray" d="m8.2 4.7 1.3 1.3" />
      </g>
    </Svg>
  );
}

function ShowcaseIcon() {
  return (
    <Svg>
      <path
        className="ficon-star"
        d="M16 5.5 18.5 12.5 25.8 12.9 20.1 17.4 22 24.5 16 20.4 10 24.5 11.9 17.4 6.2 12.9 13.5 12.5z"
        fill="currentColor"
      />
      <path className="ficon-sparkle" d="M5 4.5v3M3.5 6h3" />
      <path className="ficon-sparkle ficon-sparkle-2" d="M27 23.5v3M25.5 25h3" />
      <path className="ficon-sparkle ficon-sparkle-3" d="M26.5 4v2M25.5 5h2" />
    </Svg>
  );
}

export const featureIcons = [SpeechIcon, MovementIcon, ImprovIcon, ShowcaseIcon];
