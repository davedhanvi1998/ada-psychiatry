import type { MediaRowContent } from "@/types/content";
import { FramedImage } from "@/components/ui/FramedImage";
import { MarkerList } from "@/components/ui/MarkerList";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface MediaRowProps {
  content: MediaRowContent;
  /** Puts the photo on the right (rows alternate). */
  reversed?: boolean;
}

/** Framed photo beside a heading, copy and an optional list. */
export function MediaRow({ content, reversed = false }: MediaRowProps) {
  return (
    <article
      className={cn(
        "grid items-center gap-10 lg:gap-[58px]",
        reversed ? "lg:grid-cols-[minmax(0,1fr)_602px]" : "lg:grid-cols-[602px_minmax(0,1fr)]",
      )}
    >
      <Reveal
        from={reversed ? "right" : "left"}
        className={cn("mx-auto w-full max-w-[640px] lg:max-w-none", reversed && "lg:order-2")}
      >
        <FramedImage
          src={content.image.src}
          alt={content.image.alt}
          frameSide={reversed ? "right" : "left"}
          stroked={content.frame === "stroke"}
        />
      </Reveal>

      <Reveal
        from={reversed ? "left" : "right"}
        delay={0.1}
        className={cn(reversed && "lg:order-1")}
      >
        <h2 className="border-b border-gold pb-3.5 font-serif text-xl font-bold md:text-2xl">
          {content.heading}
        </h2>
        {content.paragraphs?.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-body whitespace-pre-line">
            {paragraph}
          </p>
        ))}
        {content.list && (
          <div className={cn(content.paragraphs ? "mt-6" : "mt-2")}>
            {content.list.title && (
              <p className="text-[17px] font-medium tracking-[0.02em] md:text-[19px]">
                {content.list.title}
              </p>
            )}
            <MarkerList items={content.list.items} marker={content.list.marker} />
          </div>
        )}
      </Reveal>
    </article>
  );
}
