"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";

import { testimonials } from "@/content/home";
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay";
import { CarouselToggle } from "@/components/ui/CarouselToggle";
import { HexagonPagination } from "@/components/ui/HexagonPagination";
import { TestimonialCard } from "./TestimonialCard";

/** Centered, looping review carousel with peeking neighbours. */
export function TestimonialsCarousel() {
  const { swiper, playing, onSwiper, toggle } = useCarouselAutoplay();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <Swiper
        modules={[A11y, Autoplay, Keyboard]}
        centeredSlides
        loop
        keyboard={{ enabled: true }}
        speed={700}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        slidesPerView={1.12}
        spaceBetween={16}
        breakpoints={{
          640: { slidesPerView: 1.3, spaceBetween: 28 },
          1024: { slidesPerView: 1.6, spaceBetween: 44 },
          1440: { slidesPerView: 1.9, spaceBetween: 44 },
        }}
        onSwiper={onSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        className="max-w-[1440px] overflow-visible!"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={testimonial.id} className="h-auto!">
            <TestimonialCard testimonial={testimonial} active={index === activeIndex} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-8 flex items-center justify-center gap-2 md:mt-10">
        <HexagonPagination
          count={testimonials.length}
          activeIndex={activeIndex}
          onSelect={(index) => swiper?.slideToLoop(index)}
          label="Choose review"
        />
        <CarouselToggle playing={playing} onToggle={toggle} label="testimonials" />
      </div>
    </div>
  );
}
