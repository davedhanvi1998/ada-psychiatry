import type {
  BlogPost,
  ConditionCardContent,
  ConsultationCtaContent,
  TreatmentIntroContent,
} from "@/types/content";
import { routes } from "@/lib/routes";
import { bookingLink, contactInfo } from "./site";

import wellnessImage from "@/assets/images/mental-health/wellness.jpg";
import clinicianImage from "@/assets/images/mental-health/clinician.jpg";
import adhdImage from "@/assets/images/mental-health/conditions/adhd.jpg";
import depressionImage from "@/assets/images/mental-health/conditions/depression.jpg";
import anxietyImage from "@/assets/images/mental-health/conditions/generalized-anxiety.jpg";
import ptsdImage from "@/assets/images/mental-health/conditions/ptsd.jpg";
import panicImage from "@/assets/images/mental-health/conditions/panic-attacks.jpg";
import pmddImage from "@/assets/images/mental-health/conditions/pmdd.jpg";
import postpartumImage from "@/assets/images/mental-health/conditions/postpartum-depression.jpg";
import lgbtqiaImage from "@/assets/images/mental-health/conditions/lgbtqia.jpg";
import moodImage from "@/assets/images/mental-health/conditions/mood-disorder.jpg";
import angerImage from "@/assets/images/mental-health/conditions/anger.jpg";
import blogCopingImage from "@/assets/images/mental-health/blog-coping-with-change.jpg";
import blogTraumaImage from "@/assets/images/mental-health/blog-types-of-trauma.jpg";
import blogSadImage from "@/assets/images/mental-health/blog-feeling-sad.jpg";

export const mentalHealthSeo = {
  title: "Mental Health",
  description:
    "Comprehensive psychiatric care for ADHD, depression, anxiety, PTSD, mood disorders and more, in person in Chandler, Arizona or online with Ada Psychiatry.",
};

export const mentalHealthIntro: TreatmentIntroContent = {
  title: "Mental Health",
  subtitleLead: "Prioritizing Your Mental Health:",
  subtitle: "Comprehensive Psychiatric Services and Support",
  feature: {
    heading: "Empowering Mental Wellness",
    body: "Mental health is a vital aspect of overall wellbeing that often gets overlooked. At our psychiatric practice, we understand the importance of mental health and offer a range of services to support our clients in achieving and maintaining optimal mental health. From therapy and medication management to hospitalization and support groups, we provide comprehensive care that is tailored to meet the unique needs of each individual.",
    image: {
      src: wellnessImage,
      alt: "A practitioner guiding a woman through a calming, eyes-closed session",
    },
  },
};

export const mentalHealthConditions = {
  heading: "We specialize in treating mental health conditions",
  conditions: [
    {
      name: "ADHD",
      description:
        "Attention-deficit/hyperactivity disorder (ADHD) affects focus, organization and impulse control. It often begins in childhood and can continue into adulthood, making work, school and relationships harder to manage. With an accurate diagnosis and the right treatment plan, symptoms can be managed effectively.",
      image: adhdImage,
      href: routes.condition("adhd"),
    },
    {
      name: "Depression",
      description:
        "Depression is one of the most common psychiatric disorders. Approximately 5 % of the U.S. population ages 18 and older experience depression in a given year. People who have lived through abuse, suffer losses or other stressful events are more likely to develop depression. Women are 50 % more likely to have depression than men. Depression is associated with high mortality and 15 % die by suicide.",
      image: depressionImage,
      href: "#",
    },
    {
      name: "Generalized Anxiety\nDisorder",
      description:
        "Generalized anxiety disorder (GAD) involves persistent, excessive worry about everyday things such as health, work or family, often with restlessness, fatigue, poor sleep and trouble concentrating. When worry becomes hard to control and starts to affect daily life, treatment can help.",
      image: anxietyImage,
      href: "#",
    },
    {
      name: "Post-Traumatic Stress\nDisorder",
      description:
        "Post-traumatic stress disorder (PTSD) can develop after experiencing or witnessing a traumatic event. It may cause flashbacks, nightmares, avoidance of reminders and feeling constantly on edge. Effective treatment can reduce symptoms and help you regain a sense of safety.",
      image: ptsdImage,
      href: "#",
    },
    {
      name: "Panic Attacks",
      description:
        "Panic attacks are sudden surges of intense fear that peak within minutes, often with a racing heart, shortness of breath, dizziness or a sense of losing control. Recurring attacks, and the fear of having another one, can be treated.",
      image: panicImage,
      href: "#",
    },
    {
      name: "Premenstrual\nDysphoric Disorder",
      description:
        "Premenstrual dysphoric disorder (PMDD) is a severe form of premenstrual syndrome. In the week or two before a period it can cause marked mood swings, irritability, depression or anxiety that interfere with daily life. Symptoms typically ease once menstruation begins.",
      image: pmddImage,
      href: "#",
    },
    {
      name: "Postpartum Depression",
      description:
        "Postpartum depression is more than the “baby blues.” It can bring lasting sadness, anxiety, exhaustion and difficulty bonding with your baby in the weeks or months after giving birth. It is common, it is not your fault, and it is treatable.",
      image: postpartumImage,
      href: "#",
    },
    {
      name: "LGBTQIA Community",
      description:
        "LGBTQIA individuals can face unique stressors, including discrimination, stigma and family or social rejection, that affect mental health. We offer affirming, judgment-free care that respects your identity and supports your wellbeing.",
      image: lgbtqiaImage,
      href: "#",
    },
    {
      name: "Mood Disorder",
      description:
        "Mood disorders, such as bipolar disorder and persistent depressive disorder, cause ongoing changes in mood that affect how you think, feel and function. Careful evaluation and an individualized treatment plan can help bring more stability to daily life.",
      image: moodImage,
      href: "#",
    },
    {
      name: "Anger",
      description:
        "Anger is a normal emotion, but when it becomes frequent, intense or hard to control it can strain relationships, work and health. Treatment can help uncover underlying causes and build healthier ways to manage it.",
      image: angerImage,
      href: "#",
    },
  ] satisfies ConditionCardContent[],
};

export const mentalHealthCta: ConsultationCtaContent = {
  heading: "Change Can Be Hard. Ada Psychiatry Can Help.",
  text: "Schedule a Consultation with an Ada Psychiatry Clinician Today",
  image: { src: clinicianImage, alt: "Smiling Ada Psychiatry clinician with arms folded" },
  primary: { label: "Book Session", href: bookingLink.href },
  phone: { label: contactInfo.phoneLabel, href: contactInfo.phoneHref },
};

export const recentBlogs: BlogPost[] = [
  { title: "How to cope with change when you have...", href: "#", image: blogCopingImage },
  { title: "What are the different types of trauma?", href: "#", image: blogTraumaImage },
  { title: "What to do when you feel sad and don't know why?", href: "#", image: blogSadImage },
];
