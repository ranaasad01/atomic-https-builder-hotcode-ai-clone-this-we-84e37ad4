"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle, Zap, ArrowRight } from 'lucide-react';
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const FAQ_ITEMS = [
  {
    key: "what-is-builder",
    category: "General",
    question: "What is Builder by HotCode?",
    answer:
      "Builder by HotCode is an AI-powered website builder that converts your plain-language descriptions into production-ready Next.js sites in seconds. You describe what you want, and Builder generates clean, well-structured TypeScript code with Tailwind CSS styling — ready to deploy or extend.",
  },
  {
    key: "what-is-credit",
    category: "Credits",
    question: "What is a credit?",
    answer:
      "One credit equals one AI generation request. A full website build typically uses 1 to 3 credits depending on complexity. Regenerating a single section costs a fraction of a credit. Credits reset monthly on your billing date.",
  },
  {
    key: "credits-rollover",
    category: "Credits",
    question: "Do unused credits roll over to the next month?",
    answer:
      "Credits do not roll over between billing periods. Each month you receive a fresh allocation based on your plan. If you find yourself consistently running out, upgrading to a higher tier is the most cost-effective option.",
  },
  {
    key: "own-code",
    category: "Ownership",
    question: "Do I own the code Builder generates?",
    answer:
      "Yes, 100%. Once you export your project, the code is yours. No licensing fees, no lock-in, no strings attached. You can use it for personal projects, client work, or commercial products without any restrictions.",
  },
  {
    key: "frameworks",
    category: "Technical",
    question: "What frameworks does Builder output?",
    answer:
      "By default, Builder generates Next.js 14 (App Router) with TypeScript and Tailwind CSS. The output follows best practices including server components, proper file structure, and accessibility standards. Additional framework targets are on our roadmap.",
  },
  {
    key: "edit-code",
    category: "Technical",
    question: "Can I edit the generated code?",
    answer:
      "Absolutely. Export your project and open it in any editor. The code is clean, well-structured, and fully documented — ready for your team to extend. Builder does not lock you into any proprietary format or runtime.",
  },
  {
    key: "free-plan",
    category: "Pricing",
    question: "Is there a free plan?",
    answer:
      "Yes. The Free tier gives you 50 credits per month with no credit card required. You get live preview, ZIP export, and community support. Upgrade any time to unlock more credits, GitHub push, Vercel deploy, and premium features.",
  },
  {
    key: "deploy",
    category: "Deployment",
    question: "How do I deploy my site?",
    answer:
      "You have three options: download a production-ready ZIP and host anywhere, push directly to a GitHub repository with one click, or deploy to Vercel instantly from the Builder dashboard. Pro and Scale plans include one-click Vercel deploy.",
  },
  {
    key: "custom-domain",
    category: "Deployment",
    question: "Can I use a custom domain?",
    answer:
      "Custom domain support is available on the Pro and Scale plans. Once you deploy to Vercel through Builder, you can attach any domain you own directly from the dashboard. Free and Starter plans use a generated subdomain.",
  },
  {
    key: "team-seats",
    category: "Pricing",
    question: "Can my team use Builder together?",
    answer:
      "Team collaboration is available on the Scale plan, which includes up to 5 seats. Each seat gets its own login and credit allocation under a shared workspace. API access is also included for teams that want to integrate Builder into their own workflows.",
  },
  {
    key: "data-privacy",
    category: "Privacy",
    question: "Is my project data private?",
    answer:
      "Yes. Your prompts and generated code are private to your account. We do not use your project content to train our models or share it with third parties. You can delete your projects and associated data at any time from your account settings.",
  },
  {
    key: "cancel-plan",
    category: "Pricing",
    question: "Can I cancel or change my plan at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time from your account settings. Cancellations take effect at the end of your current billing period, so you keep access to paid features until then.",
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];

export default function FAQPage() {
  const t = useTranslations();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden px-6 pb-16 pt-24 text-center md:pb-24 md:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[500px] w-[700px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative mx-auto max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-4 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                {t("faq.badge")}
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
            >
              {t("faq.hero.title")}
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-5 text-pretty text-lg leading-relaxed text-white/60 md:text-xl"
            >
              {t("faq.hero.subtitle")}
            </motion.p>
          </motion.div>
        </section>
      </Reveal>

      {/* Category Filter */}
      <Reveal>
        <section className="px-6 pb-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200",
                    activeCategory === cat
                      ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                      : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white/90"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Accordion */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
            {filtered.map((item, i) => {
              const isOpen = openKey === item.key;
              return (
                <Reveal key={item.key} delay={i * 0.04}>
                  <div>
                    <button
                      onClick={() => setOpenKey(isOpen ? null : item.key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                          <Zap className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="font-medium leading-snug text-white/90">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-white/40 transition-transform duration-300",
                          isOpen && "rotate-180 text-[var(--accent)]"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <motion.div
                      initial={false}
                      animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-14 text-sm leading-relaxed text-white/60">
                        {item.answer}
                      </div>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-white/40">
              {t("faq.empty")}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <Reveal>
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/10 via-[var(--accent)]/5 to-transparent p-10 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] md:p-16">
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              {t("faq.cta.title")}
            </h2>
            <p className="mt-4 text-pretty text-white/60 md:text-lg">
              {t("faq.cta.subtitle")}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-black transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                {t("faq.cta.primary")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                {t("faq.cta.secondary")}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}