import Image from "next/image";
import Link from "next/link";
import type { ConditionCardContent } from "@/types/content";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { cn } from "@/lib/cn";

const swapOut =
  "group-hover:-translate-y-1.5 group-hover:opacity-0 group-focus-within:-translate-y-1.5 group-focus-within:opacity-0";
const swapIn =
  "translate-y-1.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100";

/*
 * Photo card with a gold label bar laid over its bottom edge. On hover, or when
 * its link has keyboard focus, a dark panel fades in with the description and
 * the label swaps to "View Condition". The link is stretched over the card.
 */
function ConditionCard({ condition }: { condition: ConditionCardContent }) {
  const plainName = condition.name.replace(/\n/g, " ");

  return (
    <article className="group relative aspect-[372/431] overflow-hidden rounded-[13px] bg-ink transition-transform duration-500 ease-soft hover:-translate-y-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-gold">
      <Image
        src={condition.image}
        alt=""
        fill
        sizes="(min-width: 1280px) 372px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
        placeholder="blur"
        className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
      />

      <div className="absolute inset-x-0 top-0 bottom-16 bg-black/85 px-5 pt-5 text-white opacity-0 transition-opacity duration-500 ease-soft group-focus-within:opacity-100 group-hover:opacity-100 xl:px-6 xl:pt-[30px]">
        <p aria-hidden className="font-serif text-[17px] font-bold text-gold-light xl:text-[19px]">
          {plainName}
        </p>
        <p className="mt-2 line-clamp-9 text-[13px] leading-[21px] tracking-[0.02em] xl:mt-2.5 xl:line-clamp-10 xl:text-[15px] xl:leading-[26.5px]">
          {condition.description}
        </p>
      </div>

      {/* Name and "View Condition" share one grid cell so they can cross-fade. */}
      <div className="absolute inset-x-0 bottom-0 grid h-16 place-items-center bg-gold px-4 text-center text-white">
        <h3
          className={cn(
            "font-serif text-xl leading-[30px] font-bold whitespace-pre-line transition-[opacity,transform] duration-300 ease-soft [grid-area:1/1] lg:text-[22px] xl:text-2xl",
            swapOut,
          )}
        >
          {condition.name}
        </h3>
        {/* The link stays untransformed so its ::after can stretch over the whole card. */}
        <Link
          href={condition.href}
          className="outline-none [grid-area:1/1] after:absolute after:inset-0 after:content-['']"
        >
          <span
            className={cn(
              "inline-flex items-center gap-2 text-[15px] font-medium transition-[opacity,transform] duration-300 ease-soft",
              swapIn,
            )}
          >
            View Condition<span className="sr-only">: {plainName}</span>
            <ArrowRightIcon className="size-[18px]" />
          </span>
        </Link>
      </div>
    </article>
  );
}

interface ConditionGridProps {
  heading: string;
  conditions: ConditionCardContent[];
}

/** Sand band with wavy edges holding a three-column grid of condition cards. */
export function ConditionGrid({ heading, conditions }: ConditionGridProps) {
  return (
    <section aria-labelledby="conditions-heading" className="bg-sand">
      <WaveDivider
        topColor="var(--color-cream)"
        bottomColor="var(--color-sand)"
        waves={1}
        className="h-8 md:h-14"
      />
      <div className="mx-auto max-w-[1276px] px-5 pt-8 pb-14 md:pt-[52px] md:pb-[84px]">
        <Reveal>
          <SectionHeading id="conditions-heading">{heading}</SectionHeading>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-[60px] lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12 xl:gap-x-[60px]">
          {conditions.map((condition, index) => (
            <li key={condition.name}>
              <Reveal delay={(index % 3) * 0.08}>
                <ConditionCard condition={condition} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <WaveDivider
        topColor="var(--color-sand)"
        bottomColor="var(--color-cream)"
        waves={1}
        className="h-8 md:h-14"
      />
    </section>
  );
}
