import Image from "next/image";
import type { Testimonial } from "@/types/content";
import { HexagonPagination } from "@/components/ui/HexagonPagination";
import { QuoteIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export function TestimonialCard({
  testimonial,
  active,
}: {
  testimonial: Testimonial;
  active: boolean;
}) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[22px] bg-sand transition-[opacity,transform] duration-700 ease-soft md:rounded-[30px]",
        !active && "md:scale-[0.98]",
      )}
    >
      <blockquote className="flex-1 px-6 pt-8 pb-8 sm:px-10 md:px-14 md:pt-[50px] md:pb-12">
        <QuoteIcon className="-ml-1.5 size-12 md:size-16" />
        <p className="mt-4 text-[17px] leading-[30px] tracking-[0.03em] md:mt-6 md:text-[22px] md:leading-[38px]">
          {testimonial.quote}
        </p>
      </blockquote>
      <figcaption className="flex items-center justify-center gap-4 bg-gold-deep px-6 py-7 text-white md:py-[29px]">
        <Image
          src={testimonial.avatar}
          alt=""
          width={60}
          height={60}
          className="size-[52px] rounded-full border-2 border-white object-cover md:size-[60px]"
        />
        <span>
          <span className="block text-[19px] font-bold md:text-xl">{testimonial.name}</span>
          <span className="block text-sm text-ink/90 md:text-base">{testimonial.company}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/*
 * Slide width per breakpoint, mirroring the carousel's slidesPerView/spaceBetween:
 * (container - (perView - 1) * gap) / perView.
 */
const slideWidth =
  "w-[calc((100%_-_1.92px)/1.12)] sm:w-[calc((100%_-_8.4px)/1.3)] lg:w-[calc((100%_-_26.4px)/1.6)] min-[1440px]:w-[calc((100%_-_39.6px)/1.9)]";

/** Server-rendered first review, shown until the carousel has loaded on the client. */
export function TestimonialsPlaceholder({
  testimonial,
  count,
}: {
  testimonial: Testimonial;
  count: number;
}) {
  return (
    <div>
      <div className="mx-auto flex max-w-[1440px] justify-center">
        <div className={slideWidth}>
          <TestimonialCard testimonial={testimonial} active />
        </div>
      </div>
      <div className="mt-8 flex items-center justify-center gap-2 md:mt-10">
        <HexagonPagination count={count} activeIndex={0} label="Choose review" />
        <span className="size-6" />
      </div>
    </div>
  );
}
