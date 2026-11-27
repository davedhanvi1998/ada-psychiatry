import type {
  FaqContent,
  Feature,
  HeroSlide,
  Service,
  ServiceState,
  Step,
  Testimonial,
  Treatment,
} from "@/types/content";
import { routes } from "@/lib/routes";
import { controlledSubstancesFaq } from "./faq";
import { bookingLink } from "./site";

import heroImage from "@/assets/images/home/hero.jpg";
import founderImage from "@/assets/images/home/founder.jpg";
import mentalHealthImage from "@/assets/images/home/treatment-mental-health.jpg";
import addictionImage from "@/assets/images/home/treatment-addiction.jpg";
import weightLossImage from "@/assets/images/home/treatment-weight-loss.jpg";
import whyChooseUsImage from "@/assets/images/home/why-choose-us.jpg";
import patientAvatar from "@/assets/images/home/patient-avatar.jpg";
import arizonaImage from "@/assets/images/home/states/arizona.jpg";
import washingtonImage from "@/assets/images/home/states/washington.jpg";
import oregonImage from "@/assets/images/home/states/oregon.jpg";
import newMexicoImage from "@/assets/images/home/states/new-mexico.jpg";
import coloradoImage from "@/assets/images/home/states/colorado.jpg";
import kansasImage from "@/assets/images/home/states/kansas.jpg";
import psychiatricEvaluationIcon from "@/assets/icons/services/psychiatric-evaluation.png";
import medicationManagementIcon from "@/assets/icons/services/medication-management.png";
import supportivePsychotherapyIcon from "@/assets/icons/services/supportive-psychotherapy.png";
import adhdScreeningIcon from "@/assets/icons/services/adhd-screening.png";

export const homeSeo = {
  description:
    "Ada Psychiatry provides a safe, comfortable and warm environment to discuss your mental health, with psychiatric evaluations, medication management and therapy in person or online.",
};

export const heroSlides: HeroSlide[] = [
  {
    title: "Need a mental health provider?",
    subtitle: "No Look Further",
    description:
      "Our goal is to provide a safe, comfortable, and warm environment so that you can openly discuss your mental health needs.",
    cta: { label: "Learn More", href: "#founder" },
    image: heroImage,
  },
  {
    title: "Care that meets you where you are",
    subtitle: "In-Person & Virtual Visits",
    description:
      "Meet your provider in person or from the comfort of your own home — whichever feels right for you.",
    cta: { label: "Learn More", href: "#why-us" },
    image: heroImage,
  },
  {
    title: "A personalized path to recovery",
    subtitle: "Addiction and Recovery",
    description:
      "Our experts are trained in medication-assisted treatment. You do not have to continue to struggle alone.",
    cta: { label: "Learn More", href: "#addiction-and-recovery" },
    image: heroImage,
  },
  {
    title: "Feel like yourself again",
    subtitle: "Evaluation & Medication Management",
    description:
      "Thoughtful assessments and ongoing care plans designed around your goals, your pace, and your life.",
    cta: { label: "Learn More", href: "#services" },
    image: heroImage,
  },
  {
    title: "Trusted and empathic providers",
    subtitle: "A Concierge Approach",
    description:
      "Every visit is unhurried and focused on you, with a team that listens first and treats with compassion.",
    cta: { label: "Learn More", href: "#testimonials" },
    image: heroImage,
  },
];

export const founder = {
  heading: "Meet The Founder",
  name: "Lakeisha Appleton",
  credentials: "FNP-C, PMHNP-BC",
  quote:
    "“Mental health problems don’t define who you are. They are something you experience. You walk in the rain and you feel the rain, but, importantly, YOU ARE NOT THE RAIN.” — Matt Haig",
  cta: { label: "Learn More", href: "#why-us" },
  image: founderImage,
};

export const treatments: Treatment[] = [
  {
    id: "mental-health",
    title: "Mental health",
    description:
      "Mental health is our emotional, psychological, and social well-being. It affects how we feel, think, and act. It also helps determine how we handle stress, build relationships, relate to others, and make healthy life decisions. Mental health is vital at every stage of life. At Ada Psychiatry, we specialize in various conditions such as Depression, Anxiety, ADHD, Bipolar and more.",
    href: routes.mentalHealth,
    image: mentalHealthImage,
  },
  {
    id: "addiction-and-recovery",
    title: "Addiction and recovery",
    description:
      "Addiction is a chronic dysfunction of the brain system. An individual experiencing addiction will have difficulty staying away from the addictive behavior, display a lack of self-control, be dismayed by how the behavior may be causing problems, and lack an emotional response. At Ada Psychiatry, we assess your risk for addiction and create a comprehensive treatment plan to start your recovery. Our experts are trained in medication-assisted treatment. You do not have to continue to struggle alone.",
    href: "#services",
    image: addictionImage,
  },
  {
    id: "weight-loss",
    title: "Supervised Medical Weight Loss",
    description:
      "The primary indicator of obesity is when a person’s body mass index (BMI) is 30 or higher. Medically supervised weight loss is a program designed for individuals who are obese and are having difficulty losing weight and changing their lifestyle on their own. Our program offers supervision, FDA-approved medications, weight loss injections, diet plans, and exercise to help with each client’s needs.",
    href: "#services",
    image: weightLossImage,
  },
];

export const missionQuote = "“We help people living with and experiencing difficult times”";

export const services: Service[] = [
  { title: "Psychiatric\nEvaluation", icon: psychiatricEvaluationIcon },
  { title: "Medication\nManagement", icon: medicationManagementIcon },
  { title: "Supportive\nPsychotherapy", icon: supportivePsychotherapyIcon },
  { title: "ADHD\nScreening", icon: adhdScreeningIcon },
  { title: "MAT\nTreatment", icon: psychiatricEvaluationIcon },
  { title: "Gene Sight\nTesting", icon: medicationManagementIcon },
];

export const servicesCta = { label: "View our services", href: "#services" };

export const whyChooseUs = {
  heading: "Why Should You Choose Ada Psychiatry?",
  image: {
    src: whyChooseUsImage,
    alt: "A provider listening to a patient on a sofa",
  },
  features: [
    {
      title: "Convenient access",
      body: "We offer in-person and virtual psychiatry services where you can meet your provider in person or at the convenience of your own home.",
    },
    {
      title: "Concierge approach",
      body: "Unhurried appointments, direct communication with your care team, and scheduling that works around your life.",
    },
    {
      title: "High quality service",
      body: "Evidence-based treatment plans and thorough follow-up so every step of your care is held to the highest standard.",
    },
    {
      title: "Trusted and empathic providers",
      body: "Board-certified providers who listen without judgement and treat every patient with warmth, dignity, and respect.",
    },
  ] satisfies Feature[],
};

const sampleTestimonial = {
  quote:
    "“ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach”",
  name: "Carl Rowan",
  company: "Aglets Inc",
  avatar: patientAvatar,
};

export const testimonials: Testimonial[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  ...sampleTestimonial,
}));

export const gettingStarted = {
  heading: "Four Simple Steps To Get Started",
  steps: [
    { title: "Schedule an appointment", icon: "calendar" },
    { title: "Connect with your provider", icon: "handshake" },
    { title: "Discuss your comprehensive assessment", icon: "consult" },
    { title: "Receive your individualized treatment plan", icon: "plan" },
  ] satisfies Step[],
  cta: { label: "Schedule a Call", href: bookingLink.href },
};

export const serviceStates = {
  heading: "Now Accepting Patients In The Following States",
  states: [
    { name: "Arizona", status: "Virtual Appointment", image: arizonaImage },
    { name: "Washington", status: "Virtual Appointment", image: washingtonImage },
    { name: "Oregon", status: "Coming Soon", image: oregonImage },
    { name: "New Mexico", status: "Virtual Appointment", image: newMexicoImage },
    { name: "Colorado", status: "Virtual Appointment", image: coloradoImage },
    { name: "Kansas", status: "Virtual Appointment", image: kansasImage },
  ] satisfies ServiceState[],
};

export const homeFaq: FaqContent = {
  heading: "Frequently asked questions",
  items: [
    {
      question: "Is Ada psychiatry confidential?",
      answer:
        "We offer in-person and virtual psychiatry services where you can meet your provider in person or at the convenience of your own home.",
    },
    {
      question: "What is the best way to schedule an appointment?",
      answer:
        "Use the Schedule a Call button on this page, or call our office at 480-526-9292, Monday to Thursday between 9:00 am and 4:00 pm.",
    },
    controlledSubstancesFaq,
    {
      question: "How long does the initial appointment take?",
      answer:
        "Your first visit is a comprehensive assessment, so please allow extra time. Our team will confirm how long to plan for when you book.",
    },
  ],
  cta: { label: "See all FAQ", href: "#" },
};
