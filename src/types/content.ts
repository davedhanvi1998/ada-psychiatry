import type { StaticImageData } from "next/image";

/* ---------- Shared ---------- */

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface ImageContent {
  src: StaticImageData;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  heading: string;
  items: FaqItem[];
  cta: NavLink;
}

export type SocialNetwork = "instagram" | "facebook" | "twitter" | "tiktok" | "linkedin";

export interface SocialLink extends NavLink {
  network: SocialNetwork;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/* ---------- Home ---------- */

export interface HeroSlide {
  title: string;
  subtitle: string;
  description: string;
  cta: NavLink;
  image: StaticImageData;
}

export interface Treatment {
  id: string;
  title: string;
  description: string;
  href: string;
  image: StaticImageData;
}

export interface Service {
  /** May contain "\n" to control the two-line label wrap. */
  title: string;
  icon: StaticImageData;
}

export interface Feature {
  title: string;
  body: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  company: string;
  avatar: StaticImageData;
}

export type StepIconName = "calendar" | "handshake" | "consult" | "plan";

export interface Step {
  title: string;
  icon: StepIconName;
}

export interface ServiceState {
  name: string;
  status: "Virtual Appointment" | "Coming Soon";
  image: StaticImageData;
}

/* ---------- Treatment pages (e.g. Mental Health) ---------- */

export interface TreatmentIntroContent {
  title: string;
  /** Bold lead-in, followed by the rest of the subtitle in regular weight. */
  subtitleLead: string;
  subtitle: string;
  feature: { heading: string; body: string; image: ImageContent };
}

export interface ConditionCardContent {
  /** May contain "\n" to control the two-line wrap in the label bar. */
  name: string;
  description: string;
  image: StaticImageData;
  href: string;
}

export interface ConsultationCtaContent {
  heading: string;
  text: string;
  image: ImageContent;
  primary: NavLink;
  phone: NavLink;
}

export interface BlogPost {
  title: string;
  href: string;
  image: StaticImageData;
}

/* ---------- Condition pages (e.g. ADHD) ---------- */

export type ListMarker = "plus-gold" | "plus-dark" | "dot" | "oval";

export interface ContentList {
  title?: string;
  items: string[];
  marker: ListMarker;
}

export interface SymptomList extends ContentList {
  title: string;
}

export interface SymptomSectionContent {
  heading: string;
  image: ImageContent;
  description: string;
  lists: [SymptomList, SymptomList];
  cta?: NavLink;
}

export interface MediaRowContent {
  heading: string;
  image: ImageContent;
  /** `stroke`: gold border on the photo itself as well as the offset frame. */
  frame: "outline" | "stroke";
  paragraphs?: string[];
  list?: ContentList;
}

export interface ConditionPageContent {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; image: ImageContent; intro: string };
  overview: { heading: string; paragraphs: string[] };
  symptomSections: SymptomSectionContent[];
  details: MediaRowContent[];
  banner: { heading: string; paragraphs: string[] };
  faq: FaqContent;
  closing: { quote: string; cta: NavLink };
}
