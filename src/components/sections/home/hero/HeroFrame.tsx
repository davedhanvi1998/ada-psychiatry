import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { HeroSlide } from "@/types/content";
import { GoldButton } from "@/components/ui/GoldButton";
import { HexagonPagination } from "@/components/ui/HexagonPagination";
import { cn } from "@/lib/cn";

const contentColumn = "mx-auto w-full max-w-[1440px] px-5 md:px-12 xl:px-[100px]";

export function HeroImage({ src, preload = false }: { src: StaticImageData; preload?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      preload={preload}
      sizes="100vw"
      placeholder="blur"
      className="object-cover object-[70%_center] md:object-center"
    />
  );
}

export function HeroCopy({ slide }: { slide: HeroSlide }) {
  return (
    <div className="max-w-[470px] text-white">
      <h2 className="font-serif text-[34px] leading-[1.15] font-normal uppercase sm:text-[42px] lg:text-[48px]">
        {slide.title}
      </h2>
      <p className="mt-4 font-serif text-lg">{slide.subtitle}</p>
      <p className="mt-2 font-serif text-lg leading-7 text-white/95 md:text-xl md:leading-[28px]">
        {slide.description}
      </p>
      <GoldButton href={slide.cta.href} withArrow className="mt-8 md:mt-12">
        {slide.cta.label}
      </GoldButton>
    </div>
  );
}

interface HeroFrameProps {
  media: ReactNode;
  copy: ReactNode;
  controls: ReactNode;
}

/** Layout shared by the static first slide and the carousel: photo, gradient, copy, controls. */
export function HeroFrame({ media, copy, controls }: HeroFrameProps) {
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-black"
    >
      <div className="relative h-[560px] sm:h-[520px] lg:h-[564px]">{media}</div>

      {/* Dark gradient keeps the copy legible over the photo. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-black/85 via-black/55 to-black/0 md:via-black/35"
      />

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
        <div className={cn("pointer-events-auto", contentColumn)}>{copy}</div>
      </div>

      <div className="absolute inset-x-0 bottom-7 z-20 md:bottom-9">
        <div className={cn("flex items-center gap-2", contentColumn)}>{controls}</div>
      </div>
    </section>
  );
}

/** Server-rendered first slide, shown until the carousel has loaded on the client. */
export function HeroPlaceholder({ slide, count }: { slide: HeroSlide; count: number }) {
  return (
    <HeroFrame
      media={<HeroImage src={slide.image} preload />}
      copy={<HeroCopy slide={slide} />}
      controls={
        <>
          <HexagonPagination
            count={count}
            activeIndex={0}
            label="Choose slide"
            tone="light"
            className="-ml-[5px]"
          />
          <span className="size-6" />
        </>
      }
    />
  );
}
