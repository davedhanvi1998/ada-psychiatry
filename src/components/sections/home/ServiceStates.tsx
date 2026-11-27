import Image from "next/image";
import { serviceStates } from "@/content/home";
import type { ServiceState } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function StateCard({ state }: { state: ServiceState }) {
  return (
    <article className="group text-center">
      {/* A 2:1 box with fully rounded top corners is an exact half circle. */}
      <div className="relative mx-auto aspect-[2/1] w-full max-w-[440px] overflow-hidden rounded-t-full">
        <Image
          src={state.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 410px, (min-width: 640px) 45vw, 92vw"
          placeholder="blur"
          className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
        />
      </div>
      <h3 className="mt-8 font-serif text-[34px] leading-tight font-bold md:mt-10 md:text-[44px]">
        {state.name}
      </h3>
      <p className="mt-2 text-[17px] tracking-[0.04em] md:mt-1">{state.status}</p>
    </article>
  );
}

/** "Now Accepting Patients In The Following States": half-circle photo cards. */
export function ServiceStates() {
  const { heading, states } = serviceStates;

  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="bg-cream pt-16 pb-12 md:pt-[62px] md:pb-[90px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[78px]">
        <Reveal>
          <SectionHeading id="locations-heading" className="mx-auto max-w-[470px] leading-[1.05]">
            {heading}
          </SectionHeading>
        </Reveal>

        <ul className="mt-12 grid gap-x-9 gap-y-14 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-y-[90px]">
          {states.map((state, i) => (
            <li key={state.name}>
              <Reveal delay={(i % 3) * 0.1}>
                <StateCard state={state} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
