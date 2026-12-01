"use client";

import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";

export function HomeHeroVisuals() {
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setAutoplay(!motionPreference.matches);
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => motionPreference.removeEventListener("change", syncMotionPreference);
  }, []);

  return (
    <div className="corp-hero-lottie" aria-hidden="true">
      <Lottie
        src="/animations/dtg-home-hero-visuals.json"
        autoplay={autoplay}
        loop
        style={{ width: "100%", height: "100%" }}
      />
      <svg className="corp-hero-visual-details" viewBox="0 0 460 380" role="presentation">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(235 104)">
            <rect x="-62" y="-69" width="124" height="138" rx="15" fill="#fffdf9" stroke="#e8dfd2" />
            <rect x="-62" y="-69" width="124" height="25" rx="12" fill="#a51f23" stroke="#a51f23" />
            <text x="-48" y="-53" fill="#fff8eb" stroke="none" fontSize="7" fontWeight="700" letterSpacing="1.1">EMPLOYER BRIEF</text>
            <circle cx="45" cy="-56" r="5" fill="#c59a50" stroke="none" />
            <path d="m43 -56 2 2 3 -4" stroke="#fff8eb" strokeWidth="1.3" />
            <g stroke="#a51f23" strokeWidth="1.5">
              <circle cx="-45" cy="-24" r="5" fill="#f3e8d4" stroke="#c59a50" />
              <path d="m-47 -24 1.5 1.5 3 -3" />
              <circle cx="-45" cy="7" r="5" fill="#f3e8d4" stroke="#c59a50" />
              <path d="m-47 7 1.5 1.5 3 -3" />
              <circle cx="-45" cy="38" r="5" fill="#f3e8d4" stroke="#c59a50" />
              <path d="m-47 38 1.5 1.5 3 -3" />
            </g>
            <path d="M-31 -24h62M-31 -18h46M-31 7h58M-31 13h40M-31 38h48M-31 44h33" stroke="#83766c" strokeWidth="2.2" />
          </g>
          <g transform="translate(352 237)">
            <circle cy="-34" r="29" fill="#c99b61" stroke="#f7eee1" strokeWidth="2" />
            <path d="M-29 -37q3-27 29-27 27 0 30 27-9-10-18-12-17 11-41 12Z" fill="#382722" stroke="none" />
            <path d="M-13 -24q13 8 26 0" stroke="#764b3a" strokeWidth="2" />
            <path d="M-50 47q4-38 50-38t50 38v34h-100Z" fill="#a51f23" stroke="#fff7e9" strokeWidth="2" />
            <path d="M-27 24h54M-21 34h42" stroke="#f6e4c4" strokeWidth="2" />
            <circle cx="-42" cy="69" r="5" fill="#c59a50" stroke="none" />
            <path d="m-44 69 1.5 1.5 3-3" stroke="#fff" strokeWidth="1.4" />
          </g>
          <g transform="translate(102 276)">
            <circle r="46" stroke="#c4a26d" strokeWidth="2" />
            <circle r="30" stroke="#e1c99d" strokeWidth="1.5" />
            <path d="M-24 10 -7 -12 8 -8 25 15" stroke="#a51f23" strokeWidth="3" />
            <circle cx="-24" cy="10" r="5" fill="#a51f23" stroke="none" />
            <circle cx="25" cy="15" r="6" fill="#c59a50" stroke="#fff8eb" strokeWidth="2" />
            <path d="M-36 -30h72M-36 30h72" stroke="#dcc59c" strokeWidth="1" />
          </g>
        </g>
      </svg>
    </div>
  );
}
