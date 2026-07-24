"use client";

import { motion, type Variants } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
type pricingPlans = any;
const pricingPlans: any = [];
type homeFAQs = any;
const homeFAQs: any = [];
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Sparkles, Zap, Code2, Globe, GitBranch, Check, ChevronDown, ArrowRight, Star, Layout, Terminal, Activity } from 'lucide-react';
import { useState } from "react";
import { useTranslations } from "next-intl";

// ─── Inline data ────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Describe your site in plain English. Our AI writes production-ready Next.js code with TypeScript and Tailwind in seconds.",
  },
  {
    icon: Zap,
    title: "Live Preview",
    description:
      "See your site render in real time as the AI builds it. Tweak, regenerate, and iterate without leaving the browser.",
  },
  {
    icon: Code2,
    title: "Clean, Owned Code",
    description:
      "Every line of code is yours. Export a production ZIP or push directly to GitHub. No lock-in, no licensing fees.",
  },
  {
    icon: Globe,
    title: "One-Click Deploy",
    description:
      "Ship to Vercel with a single click from the Builder dashboard. Custom domains included on Pro and above.",
  },
  {
    icon: GitBranch,
    title: "GitHub Integration",
    description:
      "Push your generated project straight to a new or existing GitHub repo. CI/CD pipelines pick it up automatically.",
  },
  {
    icon: Terminal,
    title: "Framework-First Output",
    description:
      "Builder outputs Next.js 14 App Router with TypeScript, Tailwind CSS, and best-practice folder structure out of the box.",
  },
];

const STATS = [
  { value: "10,000+", label: "Sites generated" },
  { value: "< 30s", label: "Average build time" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4.9 / 5", label: "User satisfaction" },
];

const TESTIMONIALS = [
  {
    name: "Priya Mehta",
    role: "Indie Hacker",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sites%20generated",
    quote:
      "I launched my SaaS landing page in under 10 minutes. The code was so clean I barely had to touch it.",
  },
  {
    name: "James Okafor",
    role: "Freelance Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya%20Mehta",
    quote:
      "Builder cut my client delivery time in half. I describe the brief, export the code, and customize from there.",
  },
  {
    name: "Sofia Lindqvist",
    role: "Product Designer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia%20Lindqvist",
    quote:
      "Finally an AI builder that outputs real, readable code instead of spaghetti. My engineers actually love it.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Describe your site",
    description:
      "Type a prompt — your brand, audience, and goals. The more detail you give, the better the output.",
  },
  {
    step: "02",
    title: "AI builds it live",
    description:
      "Watch the AI generate your full Next.js site in real time. Sections, copy, components, and styles all at once.",
  },
  {
    step: "03",
    title: "Refine and export",
    description:
      "Tweak any section with a follow-up prompt, then export a production ZIP or push straight to GitHub.",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]"
    >
      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      AI Website Builder
    </motion.div>
  );
}

function PricingCard({ plan }: { plan: (typeof pricingPlans)[0] }) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-7 transition-all duration-300",
        plan.isPopular
          ? "border-[var(--accent)] bg-[var(--accent)]/5 shadow-[0_0_40px_-8px_var(--accent)]"
          : "border-white/8 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]",
      )}
    >
      {plan.isPopular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--accent)] px-4 py-0.5 text-xs font-bold uppercase tracking-widest text-black">
          Most Popular
        </span>
      )}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">{plan.name}</h3>
        <p className="mt-0.5 text-sm text-white/50">{plan.credits}</p>
      </div>
      <div className="mb-6 flex items-end gap-1">
        <span className="text-4xl font-extrabold tracking-tight text-white">
          {plan.price}
        </span>
        {plan.priceNote && (
          <span className="mb-1 text-sm text-white/50">{plan.priceNote}</span>
        )}
      </div>
      <ul className="mb-8 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            {f}
          </li>
        ))}
      </ul>
      <Link
        href="/pricing"
        className={cn(
          "block rounded-xl py-2.5 text-center text-sm font-semibold transition-all duration-200",
          plan.isPopular
            ? "bg-[var(--accent)] text-black hover:opacity-90"
            : "border border-white/15 text-white hover:border-white/40 hover:bg-white/5",
        )}
      >
        {plan.cta}
      </Link>
    </div>
  );
}

function FaqItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof homeFAQs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-white">{item.question}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-white/40 transition-transform duration-300",
            isOpen && "rotate-180 text-[var(--accent)]",
          )}
          aria-hidden="true"
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-sm leading-relaxed text-white/60">
          {item.answer}
        </p>
      </motion.div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const heroHeadlineVariants: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
    },
  };

  const heroSubVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: 0.3 },
    },
  };

  const heroCtaVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut", delay: 0.45 },
    },
  };

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 py-28 text-center"
      >
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
          <div className="absolute left-1/4 top-2/3 h-[300px] w-[300px] rounded-full bg-[var(--accent)]/5 blur-[80px]" />
        </div>

        <div className="mx-auto max-w-4xl">
          <HeroBadge />

          <motion.h1
            variants={heroHeadlineVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 text-balance text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {t("hero.headline")}
          </motion.h1>

          <motion.p
            variants={heroSubVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/60 sm:text-xl"
          >
            {t("hero.subheadline")}
          </motion.p>

          <motion.div
            variants={heroCtaVariants}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              href="https://builder.hotcode.ai"
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_24px_-4px_var(--accent)]"
            >
              {t("hero.cta_primary")}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/5"
            >
              {t("hero.cta_secondary")}
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="mt-5 text-xs text-white/35"
          >
            {t("hero.no_card")}
          </motion.p>
        </div>

        {/* Mock terminal preview */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
          className="mx-auto mt-20 w-full max-w-3xl"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_8px_48px_-12px_rgba(0,0,0,0.6)] backdrop-blur-sm">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-white/30">
                builder.hotcode.ai
              </span>
            </div>
            {/* Prompt area */}
            <div className="p-6">
              <div className="mb-4 flex items-start gap-3">
                <span className="mt-0.5 rounded-md bg-[var(--accent)]/20 p-1.5">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </span>
                <p className="text-sm leading-relaxed text-white/80">
                  Build me a SaaS landing page for a project management tool.
                  Dark theme, modern design, with a hero, features section, and
                  pricing table.
                </p>
              </div>
              <div className="mt-5 space-y-2">
                {[
                  "Generating hero section...",
                  "Writing features grid...",
                  "Building pricing table...",
                ].map((line, i) => (
                  <div key={line} className="flex items-center gap-2.5">
                    <Activity
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="text-xs text-white/50">{line}</span>
                    {i < 2 && (
                      <span className="ml-auto text-xs text-green-400/70">
                        Done
                      </span>
                    )}
                    {i === 2 && (
                      <span className="ml-auto text-xs text-[var(--accent)]">
                        Building...
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="stats"
          className="border-y border-white/8 bg-white/[0.02] px-4 py-16"
        >
          <div className="mx-auto max-w-5xl">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 gap-8 sm:grid-cols-4"
            >
              {STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="text-center"
                >
                  <div className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-white/45">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <Reveal>
        <section id="how-it-works" className="px-4 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="mb-16 text-center">
              <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("how.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t("how.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-white/55">
                {t("how.subheading")}
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {HOW_IT_WORKS.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.1}>
                  <div className="relative rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]">
                    <div className="mb-4 text-5xl font-black tracking-tighter text-[var(--accent)]/20">
                      {step.step}
                    </div>
                    <h3 className="mb-2 text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/55">
                      {step.description}
                    </p>
                    {i < HOW_IT_WORKS.length - 1 && (
                      <ArrowRight
                        className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-white/20 sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="features"
          className="bg-white/[0.015] px-4 py-24 md:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-16 text-center">
              <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("features.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t("features.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-white/55">
                {t("features.subheading")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    variants={scaleIn}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-colors duration-300 hover:border-white/20"
                  >
                    <div className="mb-4 inline-flex rounded-xl bg-[var(--accent)]/10 p-2.5">
                      <Icon
                        className="h-5 w-5 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mb-2 text-base font-bold text-white">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/55">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <Reveal>
        <section id="testimonials" className="px-4 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="mb-16 text-center">
              <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("testimonials.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t("testimonials.heading")}
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {TESTIMONIALS.map((t_item, i) => (
                <Reveal key={t_item.name} delay={i * 0.1}>
                  <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]">
                    <div className="mb-4 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star
                          key={si}
                          className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-white/70">
                      &ldquo;{t_item.quote}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <img
                        src={t_item.avatar}
                        alt={t_item.name}
                        className="h-9 w-9 rounded-full border border-white/10 object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(t_item.name)}&background=random&size=36`;
                        }}
                      />
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {t_item.name}
                        </div>
                        <div className="text-xs text-white/45">{t_item.role}</div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── PRICING PREVIEW ──────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="pricing"
          className="bg-white/[0.015] px-4 py-24 md:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-16 text-center">
              <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("pricing.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t("pricing.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-white/55">
                {t("pricing.subheading")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {pricingPlans.map((plan, i) => (
                <motion.div key={plan.key} variants={fadeInUp}>
                  <PricingCard plan={plan} />
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-10 text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-75"
              >
                {t("pricing.see_all")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <Reveal>
        <section id="faq" className="px-4 py-24 md:py-32">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("faq.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t("faq.heading")}
              </h2>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-6">
              {homeFAQs.map((item) => (
                <FaqItem
                  key={item.key}
                  item={item}
                  isOpen={openFaq === item.key}
                  onToggle={() =>
                    setOpenFaq(openFaq === item.key ? null : item.key)
                  }
                />
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-75"
              >
                {t("faq.see_all")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <Reveal>
        <section id="cta" className="px-4 py-24 md:py-32">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-12 text-center shadow-[0_0_80px_-20px_var(--accent)]">
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              aria-hidden="true"
            >
              <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[80px]" />
            </div>
            <Layout
              className="mx-auto mb-5 h-10 w-10 text-[var(--accent)]"
              aria-hidden="true"
            />
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t("cta.heading")}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-base text-white/60">
              {t("cta.subheading")}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="https://builder.hotcode.ai"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-8 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_24px_-4px_var(--accent)]"
              >
                {t("cta.button")}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/5"
              >
                {t("cta.pricing_link")}
              </Link>
            </div>
            <p className="mt-5 text-xs text-white/35">{t("cta.no_card")}</p>
          </div>
        </section>
      </Reveal>
    </main>
  );
}