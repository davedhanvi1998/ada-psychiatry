import Link from "next/link";
import type { ReactNode } from "react";
import {
  businessHours,
  careers,
  contactInfo,
  footerColumns,
  fullAddress,
  socialLinks,
} from "@/content/site";
import { siteConfig } from "@/config/site";
import type { SocialNetwork } from "@/types/content";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  TwitterIcon,
} from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

const ICON_CLASS = "size-6";

const socialIcons: Record<SocialNetwork, ReactNode> = {
  instagram: <InstagramIcon className={ICON_CLASS} />,
  facebook: <FacebookIcon className={ICON_CLASS} />,
  twitter: <TwitterIcon className={ICON_CLASS} />,
  tiktok: <TikTokIcon className={ICON_CLASS} />,
  linkedin: <LinkedInIcon className={ICON_CLASS} />,
};

function FooterHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("font-serif text-lg font-semibold text-gold-light", className)}>
      {children}
    </h2>
  );
}

const linkClass = "transition-colors duration-300 hover:text-gold-light";

/** Site footer: link columns, hours and careers, and the brand and contact block. */
export function Footer() {
  return (
    <footer id="contact" className="bg-black text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-12 px-5 pt-14 pb-16 text-sm tracking-[0.02em] sm:grid-cols-3 md:px-10 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.75fr)_auto] lg:gap-x-8 lg:pb-[90px] xl:pr-[50px] xl:pl-[99px]">
        {/* Brand and contact: first on small screens, last column on desktop. */}
        <div className="col-span-full lg:order-last lg:col-span-1 lg:-mt-3">
          <Logo wordmarkClassName="uppercase" />
          <FooterHeading className="mt-6">Locate us</FooterHeading>
          <address className="mt-1.5 leading-[22px] not-italic">
            {fullAddress}
            <br />
            Phone:{" "}
            <a href={contactInfo.phoneHref} className={linkClass}>
              {contactInfo.phone}
            </a>
          </address>
          <FooterHeading className="mt-5">Follow us</FooterHeading>
          <ul className="mt-3 flex items-center gap-5">
            {socialLinks.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  aria-label={`${siteConfig.name} on ${social.label}`}
                  className="block transition-[color,transform] duration-300 ease-soft hover:-translate-y-0.5 hover:text-gold-light"
                >
                  {socialIcons[social.network]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <FooterHeading>{column.title}</FooterHeading>
            <ul className="mt-5 space-y-3.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <FooterHeading>{businessHours.title}</FooterHeading>
          <p className="mt-5">{businessHours.days}</p>
          <p className="mt-3.5">{businessHours.hours}</p>

          <FooterHeading className="mt-8">{careers.title}</FooterHeading>
          <p className="mt-3">{careers.text}</p>
          <a href={`mailto:${contactInfo.email}`} className={cn("mt-1 inline-block", linkClass)}>
            {contactInfo.email}
          </a>
        </div>
      </div>

      <p className="border-t border-white/15 px-5 py-5 text-center text-sm tracking-[0.02em] text-white/80">
        © {siteConfig.name}. All rights reserved.
      </p>
    </footer>
  );
}
