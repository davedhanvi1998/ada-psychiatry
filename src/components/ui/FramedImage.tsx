import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";

interface FramedImageProps {
  src: StaticImageData;
  alt: string;
  /** Side the offset outline frame sticks out on. */
  frameSide: "left" | "right";
  /** Adds a gold border to the photo itself, not just the frame behind it. */
  stroked?: boolean;
  sizes?: string;
  className?: string;
}

/** Rounded photo with a gold outline frame offset down and to one side. */
export function FramedImage({
  src,
  alt,
  frameSide,
  stroked = false,
  sizes = "(min-width: 1024px) 580px, 92vw",
  className,
}: FramedImageProps) {
  return (
    <div
      className={cn(
        "group relative mb-4 md:mb-[22px]",
        frameSide === "left" ? "ml-4 md:ml-[22px]" : "mr-4 md:mr-[22px]",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-4 rounded-[19px] border-[1.5px] border-gold md:translate-y-[22px]",
          frameSide === "left"
            ? "-translate-x-4 md:-translate-x-[22px]"
            : "translate-x-4 md:translate-x-[22px]",
        )}
      />
      <div
        className={cn("relative overflow-hidden rounded-[19px]", stroked && "border-2 border-gold")}
      >
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          placeholder="blur"
          className="aspect-[578/443] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
