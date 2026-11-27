import type { ConditionPageContent } from "@/types/content";
import { controlledSubstancesFaq } from "../faq";
import { bookingLink } from "../site";

import heroImage from "@/assets/images/conditions/adhd/hero.jpg";
import adolescentsImage from "@/assets/images/conditions/adhd/adolescents.jpg";
import adultsImage from "@/assets/images/conditions/adhd/adults.jpg";
import causesImage from "@/assets/images/conditions/adhd/causes.jpg";
import treatmentImage from "@/assets/images/conditions/adhd/treatment.jpg";
import medicationImage from "@/assets/images/conditions/adhd/medication.jpg";
import behavioralTherapyImage from "@/assets/images/conditions/adhd/behavioral-therapy.jpg";
import lifestyleImage from "@/assets/images/conditions/adhd/lifestyle.jpg";

export const adhd: ConditionPageContent = {
  slug: "adhd",
  name: "ADHD",
  seo: {
    title: "ADHD Symptoms, Causes & Treatment",
    description:
      "Learn how ADHD shows up in adolescents and adults, what causes it and how it is treated, and get personalized ADHD care from Ada Psychiatry in person or online.",
  },
  hero: {
    eyebrow: "Condition",
    title: "ADHD",
    image: { src: heroImage, alt: "A stressed woman holding her head while working at a laptop" },
    intro:
      "Life can seem challenging at times for everyone. Those with ADHD may experience symptoms that make them even more complex than the average person. ADHD can impact your home, work, and personal environment. ADHD starts in childhood but can continue to affect you as an adult. If you are experiencing hyperactivity, impulse, or trouble focusing, please discuss your symptoms with our qualified clinicians.",
  },
  overview: {
    heading: "What Is ADHD",
    paragraphs: [
      "Ada Psychiatry offers evidence-based psychiatric care and wellness services to adults aged 18–64.",
      "Our approach is tailored to the mind, body and soul. Ada psychiatry treats various conditions, focusing on mental health, addiction, and wellness. We provide affordable, accessible, high-quality, and convenient in-person and telepsychiatry services.",
      "Our doors are open so people can talk openly about their mental health. Many individuals suffer silently from mental illness; we will fight the stigma together at Ada Psychiatry.",
      "We prioritize providing you with a safe, comfortable, and warm environment. If you or you know someone who will benefit from exceptional care, please inquire to learn more or book an appointment.",
    ],
  },
  symptomSections: [
    {
      heading: "ADHD Symptoms In Adolescents",
      image: { src: adolescentsImage, alt: "A teenager asleep on a desk covered in schoolwork" },
      description:
        "Diagnosing ADHD in adolescence can be more complex, and this is because teens are very different in terms of development from adults and may not share similar symptoms. Parents and teachers should look for the following if they suspect ADHD. Their home and school environment should be observed.",
      lists: [
        {
          title: "Inattentive symptoms:",
          marker: "plus-gold",
          items: [
            "Making mistakes with schoolwork",
            "Detached from interaction with adults and friends",
            "Avoiding tasks that require focus and concentration",
            "Decline in grades",
            "Difficulty keeping track of things",
            "Keeping a clean and organized room",
            "Difficulty completing chores",
            "Forgetfulness",
          ],
        },
        {
          title: "Hyperactive impulsivity symptoms",
          marker: "plus-gold",
          items: [
            "Difficulty staying still in class",
            "Talkative",
            "Fidgeting behavior",
            "Frequently interrupting",
            "Difficulty keeping track of things",
            "Keeping a clean and organized room",
            "Difficulty completing chores",
            "Forgetfulness",
          ],
        },
      ],
    },
    {
      heading: "Signs And Symptoms In Adults",
      image: {
        src: adultsImage,
        alt: "A man covering his face during a consultation with a doctor",
      },
      description:
        "ADHD is diagnosed in adults because symptoms were not identified in childhood. Diagnosis of ADHD in adults can be complex because other conditions, such as anxiety or mood disorders, cause specific symptoms of ADHD.",
      lists: [
        {
          title: "Inattentive symptoms:",
          marker: "plus-dark",
          items: [
            "Inability to focus",
            "Forgetful",
            "Misplaced items frequently",
            "Poor executive function",
            "Easily distracted",
            "Inability to focus at school or work",
            "Procrastination",
            "Making mistakes",
            "Missing key details",
          ],
        },
        {
          title: "Hyperactive impulsivity symptoms",
          marker: "plus-dark",
          items: [
            "Inability to sit still for long periods",
            "Difficulty relaxing",
            "Racing thoughts",
            "Interruptive, talkative",
            "Restlessness",
            "Fidgeting",
            "Impulsive behaviors",
          ],
        },
      ],
      cta: { label: "Book an appointment", href: bookingLink.href },
    },
  ],
  details: [
    {
      heading: "What Causes ADHD",
      image: {
        src: causesImage,
        alt: "An overwhelmed man surrounded by hands holding phones and papers",
      },
      frame: "stroke",
      paragraphs: [
        "The exact cause is unknown. Genetics plays the most significant role in determining if a child will develop ADHD.",
      ],
      list: {
        title: "Other risk factors include:",
        marker: "dot",
        items: [
          "Premature delivery",
          "Low birth weight",
          "Brain injuries",
          "Exposure to lead",
          "Tobacco or alcohol in utero",
        ],
      },
    },
    {
      heading: "How Is ADHD Treated",
      image: {
        src: treatmentImage,
        alt: "A therapist taking notes while a young man rests his head on his hands",
      },
      frame: "stroke",
      paragraphs: [
        "There is no cure for ADHD however, medications, therapy, and life changes can reduce the symptoms and improve the quality of life.\nStudies have shown that over 80 % of individuals have reduced symptoms with medications.",
      ],
      list: {
        title: "Common medications include:",
        marker: "oval",
        items: [
          "Stimulant therapy – Adderall, Ritalin, Vyvanse, Concerta, Focalin",
          "Non-stimulant therapy – Strattera, Qelbree, Guanfacine",
        ],
      },
    },
    {
      heading: "Medication Management",
      image: { src: medicationImage, alt: "A smiling pharmacist in a pharmacy" },
      frame: "outline",
      paragraphs: [
        "Stimulant and non-stimulant therapy are effective treatments for ADHD. These drugs help improve the availability of certain chemicals in the brain by increasing dopamine levels. Dopamine allows us to regulate emotional responses and take action to receive specific rewards. As a result, this improves activity and communication in your brain and signals for specific tasks. It is vital to discuss with your mental health provider to determine the right treatment plan.",
      ],
    },
    {
      heading: "Behavioral Therapy",
      image: { src: behavioralTherapyImage, alt: "A therapist comforting a young woman on a sofa" },
      frame: "outline",
      paragraphs: [
        "Behavioral therapy is effective in children to improve destructive behaviors and replace them with positive behaviors. Adults can benefit from improving coping strategies, organization skills, and impulsiveness.",
      ],
      list: {
        marker: "oval",
        items: [
          "Psychoeducation",
          "Organization and planning",
          "Navigation of distractions",
          "Development of adaptive thinking skills",
          "Reduction of procrastination behaviors",
        ],
      },
    },
    {
      heading: "Lifestyle Changes",
      image: {
        src: lifestyleImage,
        alt: "A woman meditating on the floor of a bright living room",
      },
      frame: "outline",
      list: {
        marker: "oval",
        items: [
          "Creating a daily structured routine",
          "Exercise regularly 3-4 times weekly",
          "Healthy sleep routine",
          "Maintaining routine check-up",
          "Avoiding excessive consumption of alcohol and recreational substances.",
        ],
      },
    },
  ],
  banner: {
    heading: "Find ADHD Treatment At Ada Psychiatry",
    paragraphs: [
      "We offer comprehensive treatment plans for people with ADHD. Depending on the client's needs, this may include medication management and supportive therapy.",
      "Ada also offers telepsychiatry as an option for patients who love the convenience of their homes. Being unable to come into the office should not prohibit anyone from receiving treatment for ADHD. Ada Psychiatry will tailor a treatment plan to fit your specific needs.",
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "What should I do if I or a loved one think they have ADHD?",
        answer:
          "Contact a mental health provider or your primary care provider to discuss your symptoms. ADHD can mimic other psychiatric conditions.",
      },
      controlledSubstancesFaq,
      {
        question: "How is ADHD diagnosed?",
        answer:
          "ADHD is diagnosed through a comprehensive psychiatric evaluation of your symptoms, history and how they affect daily life, which also helps rule out conditions that can look similar.",
      },
      {
        question: "How can Ada Psychiatry help with my ADHD symptoms?",
        answer:
          "We build an individualized plan that may include medication management, behavioral therapy and lifestyle changes, in person or through telepsychiatry.",
      },
    ],
    cta: { label: "See all FAQ", href: "#" },
  },
  closing: {
    quote: "“Treatment That Works Is Right At Your Fingertips.”",
    cta: { label: "Get Started", href: bookingLink.href },
  },
};
