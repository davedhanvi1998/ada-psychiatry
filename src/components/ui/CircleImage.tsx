import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";

interface CircleImageProps {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
}

/** Circular photo with the offset gold ring used in "Our Treatment Focus". */
export function CircleImage({
  src,
  alt,
  className,
  sizes = "(min-width: 768px) 422px, 340px",
}: CircleImageProps) {
  return (
    <div className={cn("group relative aspect-square w-full", className)}>
      <span
        aria-hidden
        className="absolute inset-0 translate-x-[4%] translate-y-[4%] rounded-full border-2 border-gold transition-transform duration-700 ease-soft group-hover:translate-x-[5.5%] group-hover:translate-y-[5.5%]"
      />
      <div className="relative size-full overflow-hidden rounded-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
        />
      </div>
    </div>
  );
}
