import Image from "next/image";
import { services, servicesCta } from "@/content/home";
import type { Service } from "@/types/content";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ServiceItem({ service }: { service: Service }) {
  return (
    <div className="group flex flex-col items-center text-center">
      <span className="grid size-[88px] place-items-center rounded-full bg-sand transition-[transform,background-color,box-shadow] duration-500 ease-soft group-hover:-translate-y-1.5 group-hover:bg-sand-deep group-hover:shadow-[0_14px_24px_-14px_rgba(193,140,44,0.7)] md:size-[100px]">
        <Image src={service.icon} alt="" className="size-14 md:size-[62px]" />
      </span>
      <h3 className="mt-6 font-serif text-lg leading-[28px] font-bold whitespace-pre-line md:text-[19px]">
        {service.title}
      </h3>
    </div>
  );
}

/** Six icon tiles + "View our services" CTA. */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-cream pt-12 pb-20 md:pt-16 md:pb-24"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading id="services-heading">Our Services</SectionHeading>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-[1000px] grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:mt-16 lg:grid-cols-6">
          {services.map((service, i) => (
            <li key={service.title}>
              <Reveal delay={i * 0.08}>
                <ServiceItem service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14 flex justify-center md:mt-16">
          <GoldButton href={servicesCta.href} size="lg" withArrow className="sm:text-base">
            {servicesCta.label}
          </GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
