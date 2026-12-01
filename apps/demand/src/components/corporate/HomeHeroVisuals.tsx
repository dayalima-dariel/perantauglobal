"use client";

import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";

type HeroAnimation = Record<string, unknown>;

export function HomeHeroVisuals() {
  const [autoplay, setAutoplay] = useState(false);
  const [animationData, setAnimationData] = useState<HeroAnimation | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/animations/dtg-home-hero-visuals.json")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load homepage hero animation");
        return response.json() as Promise<HeroAnimation>;
      })
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      })
      .catch(() => {
        if (!cancelled) setAnimationData(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setAutoplay(!motionPreference.matches);
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => motionPreference.removeEventListener("change", syncMotionPreference);
  }, []);

  return (
    <div className="corp-hero-lottie" aria-hidden="true">
      {animationData && (
        <Lottie
          animationData={animationData}
          autoplay={autoplay}
          loop
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}
