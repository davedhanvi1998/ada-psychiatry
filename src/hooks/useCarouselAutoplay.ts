"use client";

import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Swiper as SwiperInstance } from "swiper";

/**
 * Autoplay state for a Swiper carousel: a pause/play toggle (WCAG 2.2.2) and
 * no autoplay at all when the user prefers reduced motion.
 */
export function useCarouselAutoplay() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [playing, setPlaying] = useState(!prefersReducedMotion);

  const onSwiper = useCallback(
    (instance: SwiperInstance) => {
      setSwiper(instance);
      if (prefersReducedMotion) instance.autoplay.stop();
    },
    [prefersReducedMotion],
  );

  const toggle = useCallback(() => {
    if (!swiper) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
    setPlaying(swiper.autoplay.running);
  }, [swiper]);

  return { swiper, playing, onSwiper, toggle };
}
