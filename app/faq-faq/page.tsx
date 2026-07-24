"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircle, Zap, Code, CreditCard, Rocket } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { APP_NAME, APP_EMAIL } from "@/lib/data";
type homeFAQs = any;
const homeFAQs: any = [];
import { cn } from "@/lib/utils";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const CATEGORIES = [
  { key: "all", label: "All Questions", icon: HelpCircle },
  { key: "credits", label: "Credits & Usage", icon: Zap },
  { key: "code", label: "Code & Output", icon: Code },
  { key: "billing", label: "Billing & Plans", icon: CreditCard },
  { key: "deploy", label: "Deployment", icon: Rocket },
];

const EXTENDED_FAQS = [
  ...homeFAQs,
  {
    key: "team-seats",
    question: "How do team seats work?",
    answer:
      "On the Scale plan, up to 5 team members can share a single workspace. Each member gets their own login and can generate, preview, and export projects. Credits are pooled across the team.",
    category: "billing",
  },
  {
    key: "api-access",
    question: "What can I do with API access?",
    answer:
      "The API lets you trigger site generation programmatically, integrate Builder into your own tools, and automate deployments. Full API documentation is available in your dashboard once you're on the Scale plan.",
    category: "code",
  },
  {
    key: "custom-domain",
    question: "How do I connect a custom domain?",
    answer:
      "After deploying to Vercel via Builder, you can add a custom domain directly from the Vercel dashboard. Point your DNS records as instructed and your site will be live on your domain within minutes.",
    category: "deploy",
  },
  {
    key: "rollback",
    question: "Can I roll back to a previous version?",
    answer:
      "Yes. Every generation is saved in your project history. You can preview any past version and restore it with one click. Your credit balance is not affected by restoring a previous version.",
    category: "code",
  },
  {
    key: "cancel",
    question: "What happens if I cancel my plan?",
    answer:
      "You keep access to your current plan until the end of the billing period. After that, your account reverts to the Free tier. All your exported projects remain yours — nothing is deleted.",
    category: "billing",
  },
  {
    key: "refund",
    question: "Do you offer refunds?",
    answer:
      "We offer a 7-day money-back guarantee on all paid plans. If you're not satisfied, contact us at hello@hotcode.ai within 7 days of your first payment and we'll issue a full refund.",
    category: "billing",
  },
  {
    key: "github-push",
    question: "How does the GitHub push work?",
    answer:
      "Connect your GitHub account in settings, then choose a repository (or let Builder create one). Each export pushes a clean commit to your chosen branch — ready to open a PR or deploy from CI.",
    category: "deploy",
  },
  {
    key: "watermark",
    question: "What does the watermark look like on the Free plan?",
    answer:
      "Free plan exports include a small 'Built with Builder' badge in the footer of your generated site. Upgrading to any paid plan removes it entirely.",
    category: "billing",
  },
];

const CATEGORIZED_FAQS = EXTENDED_FAQS.map((faq) => ({
  ...faq,
  category:
    "category" in faq
      ? (faq as typeof EXTENDED_FAQS[0] & { category: string }).category
      : faq.key === "what-is-credit"
      ? "credits"
      : faq.key === "own-code" || faq.key === "frameworks" || faq.key === "edit-code"
      ? "code"
      : faq.key === "free-plan"
      ? "billing"
      : faq.key === "deploy"
      ? "deploy"
      : "all",
}));

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        "border border-white/8 rounded-2xl overflow-hidden transition-all duration-300",
        isOpen
          ? "bg-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.18)]"
          : "bg-white/[0.02] hover:bg-white/[0.04]"
      )}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]/60 rounded-2xl"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-white/90 leading-snug">{question}</span>
        <span
          className={cn(
            "mt-0.5 flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full border border-white/10 transition-all duration-300",
            isOpen
              ? "bg-[var(--brand-accent)] border-[var(--brand-accent)] rotate-180"
              : "bg-white/5"
          )}
        >
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-colors duration-300",
              isOpen ? "text-black" : "text-white/50"
            )}
          />
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 text-sm text-white/60 leading-relaxed">{answer}</div>
      </motion.div>
    </motion.div>
  );
}

export default function FaqPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered =
    activeCategory === "all"
      ? CATEGORIZED_FAQS
      : CATEGORIZED_FAQS.filter((f) => f.category === activeCategory);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-white">
      {/* Hero */}
      <Reveal>
        <section className="relative pt-28 pb-16 px-4 text-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in srgb, var(--brand-accent) 12%, transparent), transparent 70%)",
            }}
          />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--brand-accent)]/20 bg-[var(--brand-accent)]/8 text-[var(--brand-accent)] text-xs font-medium mb-6">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {t("faq.badge")}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance mb-5">
            {t("faq.hero.title")}
          </h1>
          <p className="max-w-xl mx-auto text-white/55 text-lg leading-relaxed text-pretty">
            {t("faq.hero.subtitle")}
          </p>
        </section>
      </Reveal>

      {/* Category Filter */}
      <Reveal delay={0.08}>
        <section className="px-4 pb-10">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => {
                      setActiveCategory(cat.key);
                      setOpenIndex(null);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200",
                      isActive
                        ? "bg-[var(--brand-accent)] text-black border-[var(--brand-accent)] shadow-[0_0_16px_color-mix(in_srgb,var(--brand-accent)_30%,transparent)]"
                        : "bg-white/5 text-white/60 border-white/8 hover:bg-white/10 hover:text-white/90"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Accordion */}
      <section className="px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-3"
          >
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-white/40">
                <HelpCircle className="h-10 w-10 mx-auto mb-3 opacity-30" aria-hidden="true" />
                <p>{t("faq.empty")}</p>
              </div>
            ) : (
              filtered.map((faq, i) => (
                <AccordionItem
                  key={faq.key}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                  index={i}
                />
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <Reveal>
        <section className="px-4 pb-28">
          <div className="max-w-2xl mx-auto">
            <div className="relative rounded-3xl border border-white/8 bg-white/[0.03] p-10 text-center overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-3xl"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 60% at 50% 100%, color-mix(in srgb, var(--brand-accent) 8%, transparent), transparent 70%)",
                }}
              />
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--brand-accent)]/10 border border-[var(--brand-accent)]/20 mx-auto mb-5">
                <MessageCircle className="h-6 w-6 text-[var(--brand-accent)]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight mb-3">{t("faq.cta.title")}</h2>
              <p className="text-white/55 leading-relaxed mb-7 text-pretty">
                {t("faq.cta.subtitle")}
              </p>
              <a
                href={`mailto:${APP_EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-accent)] text-black font-semibold text-sm hover:opacity-90 transition-all duration-200 shadow-[0_0_20px_color-mix(in_srgb,var(--brand-accent)_35%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]/60"
              >
                {t("faq.cta.button")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}