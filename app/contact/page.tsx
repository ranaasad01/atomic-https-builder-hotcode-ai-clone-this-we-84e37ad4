"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Clock, MessageCircle as Twitter, Code2 as Github, Briefcase as Linkedin, MessageSquare, Send, CheckCircle, AlertCircle } from 'lucide-react';
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { APP_EMAIL, APP_NAME } from "@/lib/data";
type SOCIAL_LINKS = any;
const SOCIAL_LINKS: any = [];
import { staggerContainer, fadeInUp } from "@/lib/motion";

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email Us",
    value: APP_EMAIL,
    description: "We reply within 24 hours on business days.",
    href: `mailto:${APP_EMAIL}`,
  },
  {
    icon: Clock,
    title: "Support Hours",
    value: "Mon – Fri, 9am – 6pm UTC",
    description: "Priority support available 24/7 on Pro and Scale plans.",
    href: null,
  },
  {
    icon: MessageSquare,
    title: "Community Discord",
    value: "Join our Discord",
    description: "Get help from the community and the team in real time.",
    href: SOCIAL_LINKS.discord,
  },
];

const SOCIAL = [
  { icon: Twitter, label: "Twitter", href: SOCIAL_LINKS.twitter },
  { icon: Github, label: "GitHub", href: SOCIAL_LINKS.github },
  { icon: Linkedin, label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
];

const SUBJECTS = [
  "General Inquiry",
  "Billing & Subscriptions",
  "Technical Support",
  "Feature Request",
  "Partnership",
  "Other",
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject) newErrors.subject = "Please select a subject.";
    if (!form.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (form.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    await new Promise((res) => setTimeout(res, 1400));
    setStatus("success");
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[480px] w-[480px] rounded-full bg-[var(--brand-primary)]/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {t("contact.badge")}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl"
            >
              {t("contact.hero.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)] text-pretty"
            >
              {t("contact.hero.subtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Split layout: form + info */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* Contact Form */}
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_40px_-12px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col items-center gap-5 py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--brand-primary)]/15">
                    <CheckCircle className="h-8 w-8 text-[var(--brand-primary)]" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">{t("contact.success.title")}</h2>
                  <p className="max-w-sm text-[var(--text-secondary)] leading-relaxed">
                    {t("contact.success.body")}
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" });
                    }}
                    className="mt-2 rounded-xl bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--brand-primary-fg)] transition-all duration-300 ease-out hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                  >
                    {t("contact.success.cta")}
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="mb-6 text-xl font-bold tracking-tight">{t("contact.form.heading")}</h2>
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
                      >
                        {t("contact.form.nameLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={t("contact.form.namePlaceholder")}
                        className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20 ${
                          errors.name
                            ? "border-red-500/70"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
                      >
                        {t("contact.form.emailLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={t("contact.form.emailPlaceholder")}
                        className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20 ${
                          errors.email
                            ? "border-red-500/70"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
                      >
                        {t("contact.form.subjectLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className={`w-full rounded-xl border bg-[var(--bg-base)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20 ${
                          errors.subject
                            ? "border-red-500/70"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
                      >
                        {t("contact.form.messageLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        placeholder={t("contact.form.messagePlaceholder")}
                        className={`w-full resize-none rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20 ${
                          errors.message
                            ? "border-red-500/70"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {status === "error" && (
                      <p className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {t("contact.form.errorMessage")}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileHover={{ scale: status === "submitting" ? 1 : 1.02 }}
                      whileTap={{ scale: status === "submitting" ? 1 : 0.98 }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--brand-primary-fg)] shadow-[0_0_24px_-4px_var(--brand-primary)] transition-all duration-300 ease-out hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                    >
                      {status === "submitting" ? (
                        <>
                          <svg
                            className="h-4 w-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v8H4z"
                            />
                          </svg>
                          {t("contact.form.submitting")}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          {t("contact.form.submit")}
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            <Reveal delay={0.05}>
              <h2 className="text-xl font-bold tracking-tight">{t("contact.info.heading")}</h2>
            </Reveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-4"
            >
              {CONTACT_INFO.map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    className="group flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--brand-primary)]/30 hover:bg-white/8"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)]/15 text-[var(--brand-primary)] transition-colors duration-300 group-hover:bg-[var(--brand-primary)]/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate font-semibold text-[var(--text-primary)]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );

                return item.href ? (
                  <Link
                    key={item.title}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] rounded-2xl"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div key={item.title}>{inner}</div>
                );
              })}
            </motion.div>

            {/* Social links */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)] backdrop-blur-sm">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t("contact.social.heading")}
                </p>
                <div className="flex gap-3">
                  {SOCIAL.map((s) => {
                    const Icon = s.icon;
                    return (
                      <motion.a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--brand-primary)]/40 hover:bg-[var(--brand-primary)]/10 hover:text-[var(--brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--brand-primary)]/20 bg-gradient-to-br from-[var(--brand-primary)]/10 via-[var(--brand-primary)]/5 to-transparent p-10 text-center shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_48px_-12px_rgba(0,0,0,0.28)] md:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-64 w-64 rounded-full bg-[var(--brand-primary)]/15 blur-[80px]" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
                {t("contact.cta.title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] text-pretty">
                {t("contact.cta.subtitle")}
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <motion.a
                  href="https://builder.hotcode.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--brand-primary-fg)] shadow-[0_0_24px_-4px_var(--brand-primary)] transition-all duration-300 ease-out hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                >
                  {t("contact.cta.primary")}
                </motion.a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 ease-out hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                >
                  {t("contact.cta.secondary")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}