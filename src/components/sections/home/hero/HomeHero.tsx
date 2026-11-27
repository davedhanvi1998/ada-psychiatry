"use client";

import dynamic from "next/dynamic";
import { heroSlides } from "@/content/home";
import { HeroPlaceholder } from "./HeroFrame";

/**
 * Swiper only runs in the browser, so the first slide is prerendered as static HTML
 * (headline, image and CTA in the initial response) until the carousel has loaded.
 */
export const HomeHero = dynamic(() => import("./HeroCarousel").then((mod) => mod.HeroCarousel), {
  ssr: false,
  loading: () => <HeroPlaceholder slide={heroSlides[0]} count={heroSlides.length} />,
});
