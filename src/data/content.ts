import {
  HeartHandshake,
  Home,
  Siren,
  Users,
  Coffee,
  Moon,
  HandHeart,
  Clock,
  Brain,
  ShieldCheck,
  Sparkles,
  BriefcaseBusiness,
  UserRoundCheck,
  Sprout,
  Waypoints,
} from "lucide-react";
export const company = {
  name: "New Path Services, LLC",
  shortName: "NPS",
  director: "Sheyhan Gelle",
  tagline: "Leading expressed & Determined lives",
  phone: "651-403-1320",
  email: "Sheyhan.gelle@newpathservice.com",
  address: "201 W. Travelers Trail, Suite #286, Burnsville, MN 55337, United States",
  heading: "Support That Respects Your Choices and Your Way of Life.",
  description:
    "At New Path Services, we believe everyone deserves to be heard, respected, and supported. We work with individuals to understand their needs, recognize their strengths, and provide support that reflects their personal choices and goals.",
  about:
    "The name New Path Services, LLC came from realizing that when adversity knocks on your front door, one is forced to seek out new ways of living, coping and managing life. Essentially, creating a new path to living. New Path Services, LLC is about providing people we serve with new approaches to life, one where they will feel empowered.",
  mission:
    "Empower the people we serve by helping them achieve their full potential as individuals so that they can lead expressive and determined lives.",
  vision:
    "Changing the conversation around disability from a “lack perspective” to a “strength based” model. Becoming the best at empowering people to live and lead determined lives.",
};
export type WebsiteSettings = typeof company & { primaryColor: string; secondaryColor: string };
export const defaultSettings: WebsiteSettings = {
  ...company,
  primaryColor: "#F79432",
  secondaryColor: "#202124",
};
export const pride = [
  "Practicing cultural humility in all that we do.",
  "Providing our clients with a space to be heard, as they share their lives with us.",
  "Sharing expertise with community members to support our clients and agency.",
];
export const beliefs = [
  "Every person served has a voice.",
  "Encouraging independence.",
  "Honoring and promoting basic human dignity.",
];
export const values = [
  {
    title: "Respect for Individuality",
    text: "Respect each person's individuality, race, culture, and ethnicity.",
    icon: Users,
  },
  {
    title: "Rights and Choice",
    text: "Recognize and uphold a person's rights, with a strong emphasis on choice.",
    icon: Waypoints,
  },
  {
    title: "Privacy and Confidentiality",
    text: "Respect the privacy and confidentiality of the people we serve.",
    icon: ShieldCheck,
  },
  {
    title: "Meaningful Partnerships",
    text: "Form partnerships with families, friends, support networks, community resources, and other providers assisting the individual.",
    icon: HeartHandshake,
  },
];
export const categories = [
  {
    slug: "case-management",
    name: "Waivered Case Management",
    description:
      "Person-centered case management that recognizes individual strengths, abilities, preferences, and goals.",
    icon: HeartHandshake,
  },
  {
    slug: "245d-waivered-services",
    name: "245D Waivered Services",
    description:
      "Individualized services and supports designed to encourage independence and meaningful community living.",
    icon: Sprout,
  },
  {
    slug: "fgdm",
    name: "Family Group Decision Making Facilitation",
    description:
      "A collaborative family-centered process that brings families and agency personnel together to develop plans supporting safety and well-being.",
    icon: Users,
  },
];
const serviceNames = [
  "Independent Living Skills Training",
  "24-Hour Emergency Assistance",
  "Companion Services",
  "Homemaker Services",
  "Individual Community Living Support",
  "Night Supervision",
  "Personal Support",
  "Respite Care Services",
  "Behavior Support",
  "Crisis Respite",
  "Specialist Services",
  "Supported Employment",
  "Individualized Home Support Services",
  "Semi-Independent Living Skills",
];
const descriptions = [
  "Practical training and day-to-day guidance for building everyday living skills and personal independence.",
  "Support related to urgent or unexpected assistance needs outside routine daily schedules.",
  "One-on-one companionship focused on social connection, conversation, and everyday community activities.",
  "Assistance with routine household tasks to help maintain a safe, comfortable home environment.",
  "Individualized support that helps adults manage daily routines at home and stay active in their community.",
  "Overnight supervision and support tailored to individual safety and nighttime needs.",
  "Direct, individualized assistance with daily routines shaped around a person's own preferences.",
  "Short-term relief support for individuals and the family members or caregivers who assist them.",
  "Person-centered planning and support designed around an individual's specific behavioral needs.",
  "Temporary respite support during periods of urgent behavioral or situational crisis.",
  "Targeted support arranged around specialized needs and personal goals identified by the individual's team.",
  "Guidance and practical support for exploring and maintaining meaningful employment.",
  "In-home and community support structured around an individual's own routines, choices, and goals.",
  "Skill-building support for adults working toward greater independence in housing and daily life.",
];
const icons = [
  Home,
  Siren,
  Coffee,
  Home,
  Users,
  Moon,
  HandHeart,
  Clock,
  Brain,
  ShieldCheck,
  Sparkles,
  BriefcaseBusiness,
  UserRoundCheck,
  Sprout,
];
export const services = serviceNames.map((name, index) => ({
  name,
  slug: name.toLowerCase().replaceAll(" ", "-"),
  description: descriptions[index] ?? "",
  icon: icons[index] ?? HeartHandshake,
  approval: "Pending client approval" as const,
}));
export const caseDescription =
  "New Path Services' philosophy for case management includes the use of a person-centered approach that sees people as individuals with strengths and abilities. The choice of services are guided by the interests and concerns of the individuals being served as well as their team of choice. New Path Services is unique in its ways of providing services and prides itself in being able to accommodate Clients by providing culturally appropriate staff to our diverse population. The set of services and supports that is developed is unique to the individual and is aimed at promoting their dignity and moves them toward achieving their full potential as a person and leading a meaningful life on their terms.";
export const fgdmDescription =
  "In FGDM processes, a qualified facilitator who is independent of the case brings together the family unit and the agency personnel to create and carry out a plan to safeguard children and other family members. It is critical to understand that not all families will look the same, and that FGDM is a process.";
export const fgdmAvailability =
  "New Path Services, LLC is currently providing this service to Dakota County residents involved in the Child Protection system.";
export const disclaimer =
  "I certify that my answers are true and complete to the best of my knowledge.\n\nIf this application leads to employment, I understand that false or misleading information in my application or interview may result in my release.";
export function pageHead(
  title: string,
  description = `Learn about ${title.toLowerCase()} at New Path Services, LLC in Burnsville, Minnesota.`,
) {
  return {
    meta: [
      { title: `${title} | New Path Services, LLC` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | New Path Services, LLC` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  };
}
