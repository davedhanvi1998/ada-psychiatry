import { routes } from "@/lib/routes";
import type { FooterColumn, NavItem, NavLink, SocialLink } from "@/types/content";

export const bookingLink: NavLink = { label: "Book an Appointment", href: "#contact" };

export const contactInfo = {
  street: "1820 E Ray Road, STE A107",
  city: "Chandler",
  region: "Arizona",
  regionCode: "AZ",
  postalCode: "85225",
  phone: "480-526-9292",
  phoneHref: "tel:+14805269292",
  phoneLabel: "(480) 526-9292",
  email: "career@adapsychiatry.com",
};

export const fullAddress = `${contactInfo.street}, ${contactInfo.city}, ${contactInfo.region} ${contactInfo.postalCode}`;

export const businessHours = {
  title: "Business Hours",
  days: "Monday - Thursday",
  hours: "09:00 am - 4:00 pm",
  /** Machine-readable form for structured data. */
  schema: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"] as const,
    opens: "09:00",
    closes: "16:00",
  },
};

export const utilityLinks: NavLink[] = [
  { label: "Contact Us", href: "#contact" },
  { label: "Patient Portal", href: "#" },
];

export const navItems: NavItem[] = [
  {
    label: "Who we are",
    href: "/#founder",
    children: [
      { label: "About Us", href: "/#founder" },
      { label: "Meet The Founder", href: "/#founder" },
      { label: "Why Choose Us", href: "/#why-us" },
    ],
  },
  {
    label: "Who we treat",
    href: "/#treatment",
    children: [
      { label: "Mental Health", href: routes.mentalHealth },
      { label: "Addiction and Recovery", href: "/#addiction-and-recovery" },
      { label: "Medical Weight Loss", href: "/#weight-loss" },
    ],
  },
  { label: "Services", href: "/#services" },
  {
    label: "Resources",
    href: "/#testimonials",
    children: [
      { label: "Patient Stories", href: "/#testimonials" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Who We Are", href: "/#founder" },
      { label: "What We Treat", href: "/#treatment" },
      { label: "Services", href: "/#services" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQs", href: "/#faq" },
      { label: "Blog", href: "#" },
      { label: "Fees and Insurance", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Return Policy", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
];

export const careers = {
  title: "For Careers",
  text: "Interested in joining the ADA Team?",
};

export const socialLinks: SocialLink[] = [
  { network: "instagram", label: "Instagram", href: "#" },
  { network: "facebook", label: "Facebook", href: "#" },
  { network: "twitter", label: "Twitter", href: "#" },
  { network: "tiktok", label: "TikTok", href: "#" },
  { network: "linkedin", label: "LinkedIn", href: "#" },
];
