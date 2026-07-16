"use client";

import { useEffect } from "react";

export function VideoMotionGuard() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePlayback = () => {
      document.querySelectorAll<HTMLVideoElement>("video").forEach((video) => {
        if (preference.matches) {
          video.pause();
        } else if (video.autoplay) {
          void video.play().catch(() => undefined);
        }
      });
    };

    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, []);

  return null;
}
