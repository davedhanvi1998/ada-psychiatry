"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import { heroSlides } from "@/content/home";
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay";
import { EASE_SOFT } from "@/lib/motion";
import { CarouselToggle } from "@/components/ui/CarouselToggle";
import { HexagonPagination } from "@/components/ui/HexagonPagination";
import { HeroCopy, HeroFrame, HeroImage } from "./HeroFrame";

/** Cross-fading hero carousel. The copy sits above Swiper so it animates independently. */
export function HeroCarousel() {
  const { swiper, playing, onSwiper, toggle } = useCarouselAutoplay();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <HeroFrame
      media={
        <Swiper
          modules={[A11y, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          loop
          autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          onSwiper={onSwiper}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          className="h-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.title}>
              <HeroImage src={slide.image} preload={index === 0} />
            </SwiperSlide>
          ))}
        </Swiper>
      }
      copy={
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={activeIndex}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SOFT } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
          >
            <HeroCopy slide={heroSlides[activeIndex]} />
          </m.div>
        </AnimatePresence>
      }
      controls={
        <>
          <HexagonPagination
            count={heroSlides.length}
            activeIndex={activeIndex}
            onSelect={(index) => swiper?.slideToLoop(index)}
            label="Choose slide"
            tone="light"
            className="-ml-[5px]"
          />
          <CarouselToggle playing={playing} onToggle={toggle} label="slideshow" tone="light" />
        </>
      }
    />
  );
}
