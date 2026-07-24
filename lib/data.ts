export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export interface PricingPlan {
  name: string;
  credits: string;
  price: string;
  priceNote?: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  badges: string[];
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export interface ExampleProject {
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// ─── Brand constants ────────────────────────────────────────────────────────
export const APP_NAME = "Builder by HotCode";
export const APP_TAGLINE =
  "The AI website builder that turns your ideas into production-ready sites in seconds.";
export const APP_EMAIL = "hello@hotcode.ai";
export const APP_TWITTER = "@hotcodeai";
export const APP_GITHUB = "github.com/hotcodeai";

// ─── Navigation (single source of truth) ────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Examples", href: "/examples", key: "examples" },
  { label: "FAQ", href: "/faq", key: "faq" },
  { label: "Contact Us", href: "/contact", key: "contact" },
];