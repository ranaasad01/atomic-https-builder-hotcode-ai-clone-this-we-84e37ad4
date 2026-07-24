"use client";

import { motion } from "framer-motion";
import { Check, Zap, Star } from 'lucide-react';
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
type pricingPlans = any;
const pricingPlans: any = [];
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const CREDIT_NOTES = [
  {
    icon: "⚡",
    title: "What is a credit?",
    body: "One credit equals one AI generation request. A full site build uses 1–3 credits; regenerating a single section costs a fraction of one.",
  },
  {
    icon: "🔄",
    title: "Credits reset monthly",
    body: "Your credit balance refreshes on the first of every month. Unused credits do not roll over, so build freely.",
  },
  {
    icon: "🔓",
    title: "You own the code",
    body: "Every line Builder generates is yours. Export, edit, deploy — no licensing fees, no lock-in, ever.",
  },
];

export default function PricingPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-start justify-center"
        >
          <div className="h-[480px] w-[900px] rounded-full bg-[var(--accent)]/10 blur-[120px] opacity-60 -translate-y-1/3" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)] mb-6">
              <Zap className="h-3 w-3" aria-hidden="true" />
              {t("pricing.badge")}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
            className="text-4xl font-bold tracking-tight text-balance md:text-6xl"
          >
            {t("pricing.hero.title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.18 }}
            className="mt-5 text-lg text-white/60 text-pretty max-w-xl mx-auto leading-relaxed"
          >
            {t("pricing.hero.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.key} delay={i * 0.07}>
              <div
                className={cn(
                  "relative flex flex-col rounded-2xl border p-6 transition-all duration-300",
                  plan.isPopular
                    ? "border-[var(--accent)]/60 bg-[var(--accent)]/5 shadow-[0_0_40px_-8px_var(--accent)] ring-1 ring-[var(--accent)]/20"
                    : "border-white/8 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]",
                  "shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
                )}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-0.5 text-xs font-semibold text-black">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {t("pricing.popularBadge")}
                    </span>
                  </div>
                )}

                {/* Plan name */}
                <div className="mb-4">
                  <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50">
                    {plan.name}
                  </h2>

                  {/* Credits */}
                  <div className="mt-3 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-4xl font-bold tracking-tight",
                        plan.isPopular ? "text-[var(--accent)]" : "text-white"
                      )}
                    >
                      {plan.price}
                    </span>
                    {plan.priceNote && (
                      <span className="text-sm text-white/40">{plan.priceNote}</span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-medium text-white/40 uppercase tracking-wider">
                    {plan.credits}
                  </p>
                </div>

                {/* Divider */}
                <div className="my-4 h-px bg-white/8" />

                {/* Features */}
                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.isPopular ? "text-[var(--accent)]" : "text-white/40"
                        )}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/"
                  className={cn(
                    "block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    plan.isPopular
                      ? "bg-[var(--accent)] text-black hover:opacity-90 active:scale-[0.98]"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/25 active:scale-[0.98]"
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Credit footnote */}
        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-xs text-white/35">
            {t("pricing.footnote")}
          </p>
        </Reveal>
      </section>

      {/* Credit explanation */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <Reveal>
          <h2 className="text-center text-2xl font-bold tracking-tight mb-10">
            {t("pricing.credits.heading")}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CREDIT_NOTES.map((note, i) => (
            <Reveal key={note.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 hover:border-white/15 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                <div className="text-2xl mb-3" aria-hidden="true">{note.icon}</div>
                <h3 className="font-semibold text-white mb-2">{note.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{note.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <Reveal>
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
            <h2 className="text-xl font-bold mb-3">{t("pricing.faqTeaser.heading")}</h2>
            <p className="text-white/55 text-sm mb-6 leading-relaxed">
              {t("pricing.faqTeaser.body")}
            </p>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/25 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {t("pricing.faqTeaser.cta")}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/25 bg-[var(--accent)]/5 p-10 text-center shadow-[0_0_60px_-12px_var(--accent)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-64 w-96 rounded-full bg-[var(--accent)]/15 blur-[80px]" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {t("pricing.cta.heading")}
              </h2>
              <p className="text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
                {t("pricing.cta.body")}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black hover:opacity-90 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  {t("pricing.cta.primary")}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/25 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {t("pricing.cta.secondary")}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}