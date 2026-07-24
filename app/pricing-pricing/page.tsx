"use client";

import { motion } from "framer-motion";
import { Check, Zap, Star, ArrowRight } from 'lucide-react';
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
type pricingPlans = any;
const pricingPlans: any = [];
import { cn } from "@/lib/utils";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const COMPARISON_FEATURES = [
  { label: "Generation credits / mo", free: "50", starter: "100", pro: "250", scale: "500" },
  { label: "Live preview", free: true, starter: true, pro: true, scale: true },
  { label: "Export to ZIP", free: true, starter: true, pro: true, scale: true },
  { label: "GitHub push", free: false, starter: true, pro: true, scale: true },
  { label: "One-click Vercel deploy", free: false, starter: false, pro: true, scale: true },
  { label: "Custom domain", free: false, starter: false, pro: true, scale: true },
  { label: "No watermark", free: false, starter: true, pro: true, scale: true },
  { label: "Team seats", free: false, starter: false, pro: false, scale: "Up to 5" },
  { label: "API access", free: false, starter: false, pro: false, scale: true },
  { label: "Priority support", free: false, starter: false, pro: true, scale: true },
  { label: "Dedicated support", free: false, starter: false, pro: false, scale: true },
];

const FAQS = [
  {
    q: "Can I switch plans at any time?",
    a: "Yes. Upgrades take effect immediately and you are billed the prorated difference. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    q: "Do unused credits roll over?",
    a: "Credits reset at the start of each billing cycle and do not roll over. If you consistently need more, consider upgrading to the next tier.",
  },
  {
    q: "Is there a free trial for paid plans?",
    a: "The Free tier is your trial — 50 credits per month with no credit card required. Upgrade when you are ready to unlock more power.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards via Stripe. Annual billing with a 20% discount is coming soon.",
  },
];

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto h-4 w-4 text-[var(--accent)]" aria-label="Included" />
    ) : (
      <span className="mx-auto block h-px w-4 bg-white/20" aria-label="Not included" />
    );
  }
  return <span className="text-sm font-medium text-white/80">{value}</span>;
}

export default function PricingPricingPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden px-4 pb-16 pt-28 text-center sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[520px] w-[520px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              <Zap className="h-3 w-3" aria-hidden="true" />
              {t("pricingPage.badge")}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t("pricingPage.heading")}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
              {t("pricingPage.subheading")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Pricing Cards */}
      <section className="px-4 pb-24">
        <motion.div
          className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.key}
              variants={fadeInUp}
              className={cn(
                "relative flex flex-col rounded-2xl border p-6 transition-all duration-300",
                plan.isPopular
                  ? "border-[var(--accent)] bg-[var(--accent)]/5 shadow-[0_0_40px_-8px_var(--accent)]"
                  : "border-white/8 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]",
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-0.5 text-xs font-bold text-black">
                    <Star className="h-3 w-3" aria-hidden="true" />
                    {t("pricingPage.popular")}
                  </span>
                </div>
              )}

              <div>
                <h2 className="text-base font-semibold text-white/90">{plan.name}</h2>
                <p className="mt-0.5 text-xs text-white/40">{plan.credits}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  {plan.priceNote && (
                    <span className="mb-1 text-sm text-white/40">{plan.priceNote}</span>
                  )}
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={cn(
                  "mt-8 flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                  plan.isPopular
                    ? "bg-[var(--accent)] text-black hover:opacity-90"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10",
                )}
              >
                {plan.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Comparison Table */}
      <Reveal>
        <section className="px-4 pb-28">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-center text-2xl font-bold tracking-tight sm:text-3xl">
              {t("pricingPage.compareHeading")}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-white/8">
              <table className="w-full min-w-[600px] text-sm">
                <thead>
                  <tr className="border-b border-white/8 bg-white/[0.03]">
                    <th className="px-5 py-4 text-left font-semibold text-white/50">
                      {t("pricingPage.tableFeature")}
                    </th>
                    {pricingPlans.map((p) => (
                      <th
                        key={p.key}
                        className={cn(
                          "px-4 py-4 text-center font-semibold",
                          p.isPopular ? "text-[var(--accent)]" : "text-white/70",
                        )}
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_FEATURES.map((row, i) => (
                    <tr
                      key={row.label}
                      className={cn(
                        "border-b border-white/5 transition-colors hover:bg-white/[0.02]",
                        i % 2 === 0 ? "bg-transparent" : "bg-white/[0.015]",
                      )}
                    >
                      <td className="px-5 py-3.5 text-white/70">{row.label}</td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue value={row.free} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue value={row.starter} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue value={row.pro} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue value={row.scale} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="px-4 pb-28">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-10 text-center text-2xl font-bold tracking-tight sm:text-3xl">
              {t("pricingPage.faqHeading")}
            </h2>
            <div className="space-y-4">
              {FAQS.map((item, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] p-5 hover:border-white/15 transition-colors duration-200">
                    <h3 className="font-semibold text-white/90">{item.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{item.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* CTA Banner */}
      <Reveal>
        <section className="px-4 pb-32">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-10 text-center shadow-[0_0_60px_-20px_var(--accent)]">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t("pricingPage.ctaHeading")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/60">
              {t("pricingPage.ctaBody")}
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-black transition-opacity hover:opacity-90"
              >
                {t("pricingPage.ctaPrimary")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {t("pricingPage.ctaSecondary")}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}