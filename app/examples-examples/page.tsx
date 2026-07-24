"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Eye, Code2 as Github, Star, Sparkles, Layout, Search } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";

const EXAMPLES = [
  {
    id: "saas-landing",
    title: "SaaS Landing Page",
    description: "A polished marketing site for a B2B SaaS product with pricing, features, and testimonials.",
    category: "Landing Page",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/371c5c62b42b48a6a0fed653b925d51c.png",
    stars: 142,
    featured: true,
    prompt: "Build a SaaS landing page for a project management tool with pricing and testimonials",
  },
  {
    id: "portfolio-designer",
    title: "Designer Portfolio",
    description: "A minimal, image-forward portfolio for a UI/UX designer with case studies and contact form.",
    category: "Portfolio",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/b72699f22039477db1d1dce59c40bbe8.png",
    stars: 98,
    featured: true,
    prompt: "Create a minimal portfolio for a UI/UX designer with case studies",
  },
  {
    id: "ecommerce-store",
    title: "E-Commerce Store",
    description: "A full-featured online store with product grid, cart, and checkout flow.",
    category: "E-Commerce",
    tags: ["Next.js", "Stripe", "Tailwind"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/5ff70f1f57614f5886c0332efc1314ec.jpg",
    stars: 211,
    featured: true,
    prompt: "Build an e-commerce store for handmade ceramics with cart and checkout",
  },
  {
    id: "blog-editorial",
    title: "Editorial Blog",
    description: "A clean, typographically rich blog with categories, search, and newsletter signup.",
    category: "Blog",
    tags: ["Next.js", "MDX", "Tailwind"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/5f09ebba66c1403382a2737500c09846.webp",
    stars: 76,
    featured: false,
    prompt: "Create an editorial blog with categories and newsletter signup",
  },
  {
    id: "restaurant-site",
    title: "Restaurant Website",
    description: "A warm, inviting restaurant site with menu, reservations, and gallery.",
    category: "Business",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=85/hub/file/carousel/img/2252e16a5fb90aac7ff9e197215d7352fd1a69a4",
    stars: 134,
    featured: false,
    prompt: "Build a restaurant website with menu, gallery, and reservation form",
  },
  {
    id: "startup-dashboard",
    title: "Startup Analytics Dashboard",
    description: "A data-rich analytics dashboard with charts, KPIs, and team activity feed.",
    category: "Dashboard",
    tags: ["Next.js", "Recharts", "Tailwind"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/8203c8ccf2fc4a15a4120504429e3d26.png",
    stars: 189,
    featured: true,
    prompt: "Create an analytics dashboard with revenue charts and KPI cards",
  },
  {
    id: "agency-landing",
    title: "Creative Agency",
    description: "A bold, asymmetric agency landing page with work showcase and team section.",
    category: "Landing Page",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/048b4f002f0246c6aa8d827669027e51.jpg",
    stars: 167,
    featured: false,
    prompt: "Build a creative agency site with portfolio showcase and team bios",
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio",
    description: "A code-forward portfolio for a full-stack developer with projects and skills.",
    category: "Portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/807a237f832e49178724c8ec19b70183.jpg",
    stars: 88,
    featured: false,
    prompt: "Create a developer portfolio with GitHub projects and tech stack",
  },
  {
    id: "nonprofit-org",
    title: "Nonprofit Organization",
    description: "A mission-driven nonprofit site with impact stats, donation CTA, and events.",
    category: "Business",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/3a38f7c724594732ae8bdbebb5c90bae.jpg",
    stars: 54,
    featured: false,
    prompt: "Build a nonprofit website with impact stats and donation section",
  },
  {
    id: "crypto-defi",
    title: "DeFi Protocol Landing",
    description: "A dark, futuristic landing page for a DeFi protocol with TVL stats and tokenomics.",
    category: "Landing Page",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4475a526ae3443188ebb4925682eb08d.png",
    stars: 203,
    featured: false,
    prompt: "Create a DeFi protocol landing page with TVL stats and tokenomics",
  },
  {
    id: "fitness-app",
    title: "Fitness App Landing",
    description: "An energetic fitness app marketing page with features, pricing, and app store links.",
    category: "Landing Page",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/38bb47c3e3164686ac0548b9c9d81cc9.png",
    stars: 119,
    featured: false,
    prompt: "Build a fitness app landing page with features and pricing",
  },
  {
    id: "real-estate",
    title: "Real Estate Listings",
    description: "A property listing site with search filters, map view, and agent profiles.",
    category: "Business",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/2a56002dc1de496b8d991019b2d45258.png",
    stars: 91,
    featured: false,
    prompt: "Create a real estate site with property listings and search filters",
  },
];

const ALL_CATEGORIES = ["All", ...Array.from(new Set(EXAMPLES.map((e) => e.category)))] as const;

type Category = (typeof ALL_CATEGORIES)[number];

export default function ExamplesPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filtered = EXAMPLES.filter((ex) => {
    const matchesCategory = activeCategory === "All" || ex.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFeatured = !showFeaturedOnly || ex.featured;
    return matchesCategory && matchesSearch && matchesFeatured;
  });

  return (
    <main className="min-h-screen bg-[var(--bg-base)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[var(--brand-primary)]/8 blur-[120px]" />
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-sm font-medium mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("examples.badge")}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] text-balance mb-5"
            >
              {t("examples.hero.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.16 }}
              className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed text-pretty"
            >
              {t("examples.hero.subtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Filters */}
      <Reveal>
        <section className="sticky top-16 z-20 bg-[var(--bg-base)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              {/* Category pills */}
              <div className="flex flex-wrap gap-2">
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                      activeCategory === cat
                        ? "bg-[var(--brand-primary)] text-[var(--brand-primary-fg)] border-[var(--brand-primary)]"
                        : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--brand-primary)]/50 hover:text-[var(--text-primary)]"
                    }`}
                    aria-pressed={activeCategory === cat}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search + Featured toggle */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("examples.search.placeholder")}
                    className="w-full sm:w-52 pl-9 pr-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40 transition-all"
                    aria-label={t("examples.search.placeholder")}
                  />
                </div>
                <button
                  onClick={() => setShowFeaturedOnly((v) => !v)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                    showFeaturedOnly
                      ? "bg-amber-500/15 border-amber-500/40 text-amber-500"
                      : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-amber-500/40 hover:text-amber-500"
                  }`}
                  aria-pressed={showFeaturedOnly}
                >
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("examples.filter.featured")}
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <Reveal>
              <div className="text-center py-24">
                <Layout className="h-12 w-12 text-[var(--text-muted)] mx-auto mb-4" aria-hidden="true" />
                <p className="text-[var(--text-secondary)] text-lg">{t("examples.empty.message")}</p>
                <button
                  onClick={() => { setActiveCategory("All"); setSearchQuery(""); setShowFeaturedOnly(false); }}
                  className="mt-4 text-[var(--brand-primary)] text-sm font-medium hover:underline"
                >
                  {t("examples.empty.reset")}
                </button>
              </div>
            </Reveal>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((example, i) => (
                <motion.div
                  key={example.id}
                  variants={fadeInUp}
                  className="group relative flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08),0_16px_40px_-12px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-muted)]">
                    <img
                      src={example.image}
                      alt={example.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                    {example.featured && (
                      <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {t("examples.card.featured")}
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-semibold shadow-lg"
                        aria-label={`${t("examples.card.preview")} ${example.title}`}
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        {t("examples.card.preview")}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-[var(--brand-primary-fg)] text-sm font-semibold shadow-lg"
                        aria-label={`${t("examples.card.useTemplate")} ${example.title}`}
                      >
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        {t("examples.card.useTemplate")}
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h2 className="text-base font-semibold text-[var(--text-primary)] leading-snug">
                        {example.title}
                      </h2>
                      <div className="flex items-center gap-1 text-[var(--text-muted)] text-xs shrink-0">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {example.stars}
                      </div>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
                      {example.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="px-2 py-0.5 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-xs font-medium border border-[var(--brand-primary)]/20">
                        {example.category}
                      </span>
                      {example.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-muted)] text-xs border border-[var(--border-subtle)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Prompt preview */}
                    <div className="rounded-lg bg-[var(--bg-muted)] border border-[var(--border-subtle)] px-3 py-2 mb-4">
                      <p className="text-xs text-[var(--text-muted)] font-mono leading-relaxed line-clamp-2">
                        &ldquo;{example.prompt}&rdquo;
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[var(--brand-primary)] text-[var(--brand-primary-fg)] text-sm font-semibold transition-opacity hover:opacity-90"
                        aria-label={`${t("examples.card.buildSimilar")} ${example.title}`}
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("examples.card.buildSimilar")}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                        aria-label={`${t("examples.card.viewSource")} ${example.title}`}
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Result count */}
          {filtered.length > 0 && (
            <Reveal delay={0.1}>
              <p className="text-center text-sm text-[var(--text-muted)] mt-10">
                {t("examples.results.showing")} <span className="font-semibold text-[var(--text-secondary)]">{filtered.length}</span> {t("examples.results.of")} <span className="font-semibold text-[var(--text-secondary)]">{EXAMPLES.length}</span> {t("examples.results.examples")}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <Reveal>
        <section className="py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-primary)] px-8 py-14 md:px-16 text-center shadow-[0_8px_40px_-8px_rgba(0,0,0,0.25)]">
              <div className="absolute inset-0 -z-10 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white blur-3xl" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--brand-primary-fg)] mb-4 text-balance">
                {t("examples.cta.title")}
              </h2>
              <p className="text-[var(--brand-primary-fg)]/80 text-lg mb-8 max-w-xl mx-auto text-pretty">
                {t("examples.cta.subtitle")}
              </p>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[var(--brand-primary)] font-semibold text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                {t("examples.cta.button")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}