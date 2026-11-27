"use client";

import dynamic from "next/dynamic";
import { testimonials } from "@/content/home";
import { TestimonialsPlaceholder } from "./TestimonialCard";

/** Loads Swiper in the browser only; the first review is prerendered in the meantime. */
export const LazyTestimonialsCarousel = dynamic(
  () => import("./TestimonialsCarousel").then((mod) => mod.TestimonialsCarousel),
  {
    ssr: false,
    loading: () => (
      <TestimonialsPlaceholder testimonial={testimonials[0]} count={testimonials.length} />
    ),
  },
);
