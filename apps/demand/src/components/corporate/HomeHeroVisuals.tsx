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
    </div>
  );
}
