"use client";

import { motion, type Variants } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
type pricingPlans = any;
const pricingPlans: any = [];
type homeFAQs = any;
const homeFAQs: any = [];
import Link from "next/link";
import { Sparkles, Zap, Code, Globe, Code2 as Github, ArrowRight, Check, ChevronDown, Star, Layout, Terminal, Download } from 'lucide-react';
import { useState } from "react";
import { useTranslations } from "next-intl";

// ─── Inline mock data ────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Describe your site in plain English and watch Builder produce a complete, production-ready Next.js codebase in seconds.",
  },
  {
    icon: Code,
    title: "Clean, Typed Code",
    description:
      "Every output is TypeScript-strict, Tailwind-styled, and App Router-ready. No spaghetti, no boilerplate — just code you'd be proud to ship.",
  },
  {
    icon: Layout,
    title: "Live Preview",
    description:
      "See your site render in real time as Builder generates it. Tweak sections, swap colors, and iterate without leaving the browser.",
  },
  {
    icon: Github,
    title: "GitHub Push",
    description:
      "Connect your GitHub account and push directly to a new repo with one click. Your CI/CD pipeline picks up from there.",
  },
  {
    icon: Globe,
    title: "One-Click Deploy",
    description:
      "Ship to Vercel instantly from the Builder dashboard. Custom domains, edge functions, and analytics included.",
  },
  {
    icon: Terminal,
    title: "Fully Editable",
    description:
      "Export a clean ZIP and open it in VS Code, Cursor, or any editor. The code is yours — extend it however you like.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Describe your site",
    description:
      "Type a prompt — your brand, your audience, the vibe you want. Be as brief or as detailed as you like.",
  },
  {
    number: "02",
    title: "Builder generates it",
    description:
      "Our AI writes the full Next.js codebase, picks a cohesive design, and renders a live preview in seconds.",
  },
  {
    number: "03",
    title: "Refine and ship",
    description:
      "Iterate on sections, push to GitHub, and deploy to Vercel — all without leaving the Builder dashboard.",
  },
];

const SOCIAL_PROOF = [
  {
    quote:
      "I shipped a client landing page in under 10 minutes. The code was cleaner than what I'd write myself.",
    author: "Priya S.",
    role: "Freelance Developer",
    stars: 5,
  },
  {
    quote:
      "Builder replaced our entire design-to-dev handoff process. We prototype in Builder, then hand off the ZIP.",
    author: "Marcus T.",
    role: "Product Lead, Fintech Startup",
    stars: 5,
  },
  {
    quote:
      "The generated Tailwind is actually readable. I was shocked. This is the first AI tool I trust with real projects.",
    author: "Lena K.",
    role: "Senior Frontend Engineer",
    stars: 5,
  },
];

const STAT_ITEMS = [
  { value: "10k+", label: "Sites generated" },
  { value: "98%", label: "Satisfaction rate" },
  { value: "< 30s", label: "Average build time" },
  { value: "100%", label: "Code ownership" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-[var(--brand-accent)] text-[var(--brand-accent)]" />
      ))}
    </div>
  );
}

function FAQAccordion({ items }: { items: typeof homeFAQs }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="divide-y divide-white/10">
      {items.map((item) => (
        <div key={item.key} className="py-5">
          <button
            className="flex w-full items-center justify-between gap-4 text-left"
            onClick={() => setOpen(open === item.key ? null : item.key)}
            aria-expanded={open === item.key}
          >
            <span className="text-base font-medium text-white">{item.question}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-white/50 transition-transform duration-300 ${
                open === item.key ? "rotate-180" : ""
              }`}
            />
          </button>
          <motion.div
            initial={false}
            animate={{ height: open === item.key ? "auto" : 0, opacity: open === item.key ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm leading-relaxed text-white/60">{item.answer}</p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();

  const heroTextVariants: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: i * 0.12 },
    }),
  };

  return (
    <main className="relative overflow-x-hidden bg-[var(--bg-base)] text-white">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 pt-24 pb-20 text-center">
        {/* Mesh glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(var(--accent-rgb), 0.18) 0%, transparent 70%)",
          }}
        />

        <motion.div
          custom={0}
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {t("hero.badge")}
        </motion.div>

        <motion.h1
          custom={1}
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-balance text-5xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          {t("hero.headline")}
        </motion.h1>

        <motion.p
          custom={2}
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/60"
        >
          {t("hero.subheadline")}
        </motion.p>

        <motion.div
          custom={3}
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/pricing"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-bold text-[var(--bg-base)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.45)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgba(var(--accent-rgb),0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            {t("hero.cta_primary")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/examples"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            {t("hero.cta_secondary")}
          </Link>
        </motion.div>

        {/* Hero visual: mock builder UI */}
        <motion.div
          custom={4}
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="relative mx-auto mt-16 w-full max-w-4xl"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_32px_80px_-16px_rgba(0,0,0,0.6)] backdrop-blur-sm">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 flex-1 rounded-md bg-white/10 px-3 py-1 text-xs text-white/40">
                builder.hotcode.ai
              </span>
            </div>
            {/* Prompt bar */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[var(--bg-base)] px-5 py-4">
              <Sparkles className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
              <span className="flex-1 text-sm text-white/70">
                {t("hero.mock_prompt")}
              </span>
              <span className="rounded-full bg-[var(--brand-accent)] px-3 py-1 text-xs font-bold text-[var(--bg-base)]">
                {t("hero.mock_generate")}
              </span>
            </div>
            {/* Mock preview area */}
            <div className="grid grid-cols-5 divide-x divide-white/10">
              {/* Sidebar */}
              <div className="col-span-1 space-y-2 bg-white/[0.03] p-4">
                {["Pages", "Components", "Assets", "Settings"].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg px-3 py-2 text-xs text-white/40 hover:bg-white/10 hover:text-white/70"
                  >
                    {label}
                  </div>
                ))}
              </div>
              {/* Preview */}
              <div className="col-span-4 min-h-[260px] bg-[var(--bg-base)] p-6">
                <div className="mb-4 h-8 w-2/3 rounded-lg bg-white/10" />
                <div className="mb-2 h-4 w-full rounded bg-white/5" />
                <div className="mb-2 h-4 w-5/6 rounded bg-white/5" />
                <div className="mb-6 h-4 w-4/6 rounded bg-white/5" />
                <div className="flex gap-3">
                  <div className="h-9 w-28 rounded-full bg-[var(--brand-accent)]/70" />
                  <div className="h-9 w-28 rounded-full border border-white/20" />
                </div>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="mb-2 h-5 w-5 rounded bg-[var(--brand-accent)]/40" />
                      <div className="mb-1 h-3 w-3/4 rounded bg-white/20" />
                      <div className="h-2 w-full rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Glow under card */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-12 left-1/2 -z-10 h-40 w-3/4 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "rgba(var(--accent-rgb), 0.12)" }}
          />
        </motion.div>
      </section>

      {/* ── Stats bar ── */}
      <Reveal>
        <section className="border-y border-white/10 bg-white/[0.03] py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
            {STAT_ITEMS.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-extrabold tracking-tight text-[var(--brand-accent)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── How it works ── */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
              {t("how.eyebrow")}
            </span>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              {t("how.heading")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
              {t("how.subheading")}
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-3">
            {/* Connector line */}
            <div
              aria-hidden
              className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[var(--brand-accent)]/30 to-transparent md:block"
            />
            {STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.1}>
                <div className="relative rounded-2xl border border-white/10 bg-white/5 p-7 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)] backdrop-blur-sm">
                  <span className="mb-4 inline-block text-4xl font-black tracking-tighter text-[var(--brand-accent)]/30">
                    {step.number}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Features ── */}
      <Reveal>
        <section className="relative py-24 md:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(var(--accent-rgb), 0.08) 0%, transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
                {t("features.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                {t("features.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
                {t("features.subheading")}
              </p>
            </div>

            {/* Asymmetric bento grid */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Large card */}
              <Reveal delay={0} className="md:col-span-2 md:row-span-2">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-accent)]/15">
                    <Sparkles className="h-6 w-6 text-[var(--brand-accent)]" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-white">
                    {FEATURES[0].title}
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-white/55">
                    {FEATURES[0].description}
                  </p>
                  {/* Mini prompt demo */}
                  <div className="mt-auto rounded-xl border border-white/10 bg-[var(--bg-base)] p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/30">
                      {t("features.prompt_label")}
                    </p>
                    <p className="text-sm text-white/70">
                      {t("features.prompt_example")}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-4/5 rounded-full bg-[var(--brand-accent)]" />
                      </div>
                      <span className="text-xs text-[var(--brand-accent)]">
                        {t("features.generating")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>

              {/* Smaller cards */}
              {FEATURES.slice(1).map((feat, i) => (
                <Reveal key={feat.title} delay={i * 0.07}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.25)]"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-accent)]/15">
                      <feat.icon className="h-5 w-5 text-[var(--brand-accent)]" />
                    </div>
                    <h3 className="mb-2 text-base font-bold text-white">{feat.title}</h3>
                    <p className="text-sm leading-relaxed text-white/55">{feat.description}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Pricing preview ── */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
              {t("pricing_preview.eyebrow")}
            </span>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              {t("pricing_preview.heading")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
              {t("pricing_preview.subheading")}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricingPlans.map((plan, i) => (
              <Reveal key={plan.key} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`relative flex flex-col rounded-2xl border p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)] ${
                    plan.isPopular
                      ? "border-[var(--brand-accent)]/60 bg-[var(--brand-accent)]/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  {plan.isPopular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--brand-accent)] px-3 py-0.5 text-xs font-bold text-[var(--bg-base)]">
                      {t("pricing_preview.popular_badge")}
                    </span>
                  )}
                  <p className="text-sm font-semibold text-white/60">{plan.name}</p>
                  <div className="mt-2 flex items-end gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      {plan.price}
                    </span>
                    {plan.priceNote && (
                      <span className="mb-1 text-sm text-white/40">{plan.priceNote}</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-white/40">{plan.credits}</p>
                  <ul className="my-6 flex-1 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-white/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/pricing"
                    className={`mt-auto block rounded-full py-2.5 text-center text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] ${
                      plan.isPopular
                        ? "bg-[var(--brand-accent)] text-[var(--bg-base)] hover:brightness-110"
                        : "border border-white/20 text-white hover:border-white/40 hover:bg-white/10"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white"
            >
              {t("pricing_preview.compare_link")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>

      {/* ── Testimonials ── */}
      <Reveal>
        <section className="relative py-24 md:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 border-y border-white/10 bg-white/[0.025]"
          />
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
                {t("testimonials.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                {t("testimonials.heading")}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {SOCIAL_PROOF.map((item, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                  >
                    <StarRating count={item.stars} />
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-accent)]/20 text-sm font-bold text-[var(--brand-accent)]">
                        {item.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.author}</p>
                        <p className="text-xs text-white/40">{item.role}</p>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FAQ ── */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
              {t("faq_section.eyebrow")}
            </span>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              {t("faq_section.heading")}
            </h2>
          </div>
          <FAQAccordion items={homeFAQs} />
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white"
            >
              {t("faq_section.more_link")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>

      {/* ── CTA ── */}
      <Reveal>
        <section className="relative overflow-hidden py-24 md:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(var(--accent-rgb), 0.15) 0%, transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
              {t("cta.heading")}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/55">
              {t("cta.subheading")}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/pricing"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-8 py-4 text-sm font-bold text-[var(--bg-base)] shadow-[0_0_28px_rgba(var(--accent-rgb),0.5)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                {t("cta.primary_btn")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <Download className="h-4 w-4" />
                {t("cta.secondary_btn")}
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/30">{t("cta.disclaimer")}</p>
          </div>
        </section>
      </Reveal>
    </main>
  );
}