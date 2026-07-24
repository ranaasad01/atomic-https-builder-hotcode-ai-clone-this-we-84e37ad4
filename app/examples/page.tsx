"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";

const EXAMPLES = [
  {
    id: "portfolio-alex-chen",
    title: "Modern Portfolio Website",
    author: "Alex Chen",
    prompt: "A minimal dark portfolio for a full-stack developer with project showcase and contact form",
    category: "Portfolio",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/d4d34828ebda4c14aaede800981d2fd3.jpg",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    accentColor: "from-violet-500/20 to-indigo-500/20",
    badgeColor: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
  {
    id: "tesla-cybertruck",
    title: "Tesla Website",
    author: "Cybertruck",
    prompt: "A bold, cinematic Tesla-style landing page for the Cybertruck with full-bleed hero and specs section",
    category: "Product",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4dfc3ca8e6d44cb5afb88148f1449090.jpg",
    tags: ["Next.js", "Tailwind", "Dark Mode"],
    accentColor: "from-red-500/20 to-orange-500/20",
    badgeColor: "bg-red-500/10 text-red-300 border-red-500/20",
  },
  {
    id: "apple-store",
    title: "Apple Store Website",
    author: "Apple Store",
    prompt: "A clean, premium Apple Store-style e-commerce page with product grid, hero banner, and cart",
    category: "E-commerce",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/2453f2567f0c462a87e0bec28eb3d4bb.jpg",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    accentColor: "from-blue-500/20 to-cyan-500/20",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  },
  {
    id: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    author: "DataFlow",
    prompt: "A modern SaaS analytics dashboard with charts, KPI cards, and a dark sidebar navigation",
    category: "Dashboard",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/ffc54a8904c842b28f8e44238b7c0c83.png",
    tags: ["Next.js", "Recharts", "Tailwind"],
    accentColor: "from-emerald-500/20 to-teal-500/20",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  {
    id: "restaurant-landing",
    title: "Restaurant Landing Page",
    author: "Maison Lumière",
    prompt: "A warm, elegant restaurant website with hero image, menu section, and reservation form",
    category: "Hospitality",
    image: "https://s3-alpha.figma.com/hub/file/6169987556/d1ed33bb-1054-4a3c-871f-24eb4b620dd0-cover.png",
    tags: ["Next.js", "Tailwind", "Animations"],
    accentColor: "from-amber-500/20 to-yellow-500/20",
    badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  },
  {
    id: "startup-landing",
    title: "Startup Landing Page",
    author: "Launchpad AI",
    prompt: "A high-converting startup landing page with feature grid, testimonials, and pricing table",
    category: "Marketing",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e5a221584bbe4bfd9aaa3ce924a1f1ae.png",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    accentColor: "from-pink-500/20 to-rose-500/20",
    badgeColor: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(EXAMPLES.map((e) => e.category)))];

export default function ExamplesPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[500px] w-[800px] rounded-full bg-[var(--brand-primary)]/5 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-5xl px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/20 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("examples.badge")}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
              className="text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-6xl"
            >
              {t("examples.hero.title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.16 }}
              className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {t("examples.hero.subtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Category Filter */}
      <Reveal delay={0.05}>
        <section className="mx-auto max-w-6xl px-6 pb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--brand-primary)]/40 hover:bg-[var(--brand-primary)]/10 hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Examples Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {EXAMPLES.map((example) => (
            <motion.article
              key={example.id}
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/3 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.2)] transition-all duration-300 hover:border-[var(--brand-primary)]/30 hover:shadow-[0_4px_32px_-8px_rgba(0,0,0,0.3)]"
            >
              {/* Image */}
              <div className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${example.accentColor} bg-neutral-900`}>
                <img
                  src={example.image}
                  alt={`${example.title} preview`}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = "none";
                  }}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Category badge */}
                <span
                  className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm ${example.badgeColor}`}
                >
                  {example.category}
                </span>

                {/* External link icon */}
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <ExternalLink className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h2 className="text-base font-semibold leading-snug text-[var(--text-primary)]">
                    {example.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                    {example.author}
                  </p>
                </div>

                <p className="flex-1 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                  {t("examples.card.promptLabel")}: {example.prompt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {example.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/8 bg-white/5 px-2 py-0.5 text-xs text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* CTA Banner */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--brand-primary)]/20 bg-gradient-to-br from-[var(--brand-primary)]/10 via-transparent to-indigo-500/10 px-8 py-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_48px_-12px_rgba(0,0,0,0.25)]">
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-96 rounded-full bg-[var(--brand-primary)]/10 blur-[80px]" />
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/20 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {t("examples.cta.badge")}
              </motion.div>

              <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                {t("examples.cta.title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-[var(--text-secondary)]">
                {t("examples.cta.subtitle")}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-7 py-3 text-sm font-semibold text-black transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_24px_rgba(var(--brand-primary-rgb),0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  {t("examples.cta.primary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  {t("examples.cta.secondary")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}