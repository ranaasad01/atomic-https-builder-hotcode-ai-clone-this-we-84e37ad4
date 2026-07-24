"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, MessageCircle as Twitter, Code2 as Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { APP_EMAIL } from "@/lib/data";
type SOCIAL_LINKS = any;
const SOCIAL_LINKS: any = [];
import { fadeInUp, staggerContainer } from "@/lib/motion";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: APP_EMAIL,
    href: `mailto:${APP_EMAIL}`,
    description: "Best for detailed questions or partnership inquiries.",
  },
  {
    icon: Twitter,
    label: "Twitter",
    value: "@hotcodeai",
    href: SOCIAL_LINKS.twitter,
    description: "Quick questions, feedback, or just to say hi.",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "hotcodeai",
    href: SOCIAL_LINKS.github,
    description: "Bug reports, feature requests, and open-source contributions.",
  },
  {
    icon: MessageSquare,
    label: "Discord",
    value: "Join our community",
    href: SOCIAL_LINKS.discord,
    description: "Real-time help from the team and the Builder community.",
  },
];

export default function ContactPage() {
  const t = useTranslations();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = t("contact.form.errors.nameRequired");
    if (!formData.email.trim()) {
      newErrors.email = t("contact.form.errors.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t("contact.form.errors.emailInvalid");
    }
    if (!formData.subject.trim()) newErrors.subject = t("contact.form.errors.subjectRequired");
    if (!formData.message.trim()) {
      newErrors.message = t("contact.form.errors.messageRequired");
    } else if (formData.message.trim().length < 20) {
      newErrors.message = t("contact.form.errors.messageTooShort");
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormState("submitting");
    await new Promise((res) => setTimeout(res, 1400));
    setFormState("success");
  };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[var(--brand-primary)]/10 blur-[120px]" />
          </div>
          <div className="mx-auto max-w-3xl px-6 text-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center gap-5"
            >
              <motion.span
                variants={fadeInUp}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {t("contact.hero.badge")}
              </motion.span>
              <motion.h1
                variants={fadeInUp}
                className="text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl lg:text-6xl"
              >
                {t("contact.hero.title")}
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]"
              >
                {t("contact.hero.subtitle")}
              </motion.p>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* Main content: form + channels */}
      <section className="mx-auto max-w-6xl px-6 pb-28 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Contact Form */}
          <Reveal>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_40px_-12px_rgba(0,0,0,0.24)] backdrop-blur-sm md:p-10">
              {formState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col items-center gap-5 py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--brand-primary)]/15">
                    <CheckCircle className="h-8 w-8 text-[var(--brand-primary)]" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                    {t("contact.success.title")}
                  </h2>
                  <p className="max-w-sm text-[var(--text-secondary)]">
                    {t("contact.success.body")}
                  </p>
                  <button
                    onClick={() => {
                      setFormState("idle");
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-2 rounded-xl border border-[var(--brand-primary)]/40 bg-[var(--brand-primary)]/10 px-6 py-2.5 text-sm font-medium text-[var(--brand-primary)] transition-all duration-200 hover:bg-[var(--brand-primary)]/20"
                  >
                    {t("contact.success.again")}
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="mb-7 text-xl font-semibold text-[var(--text-primary)]">
                    {t("contact.form.heading")}
                  </h2>
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                    {/* Name + Email row */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm font-medium text-[var(--text-secondary)]">
                          {t("contact.form.nameLabel")} <span className="text-[var(--brand-primary)]">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange("name")}
                          placeholder={t("contact.form.namePlaceholder")}
                          className={`rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--brand-primary)]/40 ${
                            errors.name
                              ? "border-red-500/60"
                              : "border-white/10 hover:border-white/20 focus:border-[var(--brand-primary)]/50"
                          }`}
                        />
                        {errors.name && (
                          <span className="flex items-center gap-1 text-xs text-red-400">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" />
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-medium text-[var(--text-secondary)]">
                          {t("contact.form.emailLabel")} <span className="text-[var(--brand-primary)]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange("email")}
                          placeholder={t("contact.form.emailPlaceholder")}
                          className={`rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--brand-primary)]/40 ${
                            errors.email
                              ? "border-red-500/60"
                              : "border-white/10 hover:border-white/20 focus:border-[var(--brand-primary)]/50"
                          }`}
                        />
                        {errors.email && (
                          <span className="flex items-center gap-1 text-xs text-red-400">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" />
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="text-sm font-medium text-[var(--text-secondary)]">
                        {t("contact.form.subjectLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={handleChange("subject")}
                        className={`rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--brand-primary)]/40 ${
                          errors.subject
                            ? "border-red-500/60"
                            : "border-white/10 hover:border-white/20 focus:border-[var(--brand-primary)]/50"
                        }`}
                      >
                        <option value="" disabled>
                          {t("contact.form.subjectPlaceholder")}
                        </option>
                        <option value="general">{t("contact.form.subjectOptions.general")}</option>
                        <option value="billing">{t("contact.form.subjectOptions.billing")}</option>
                        <option value="technical">{t("contact.form.subjectOptions.technical")}</option>
                        <option value="partnership">{t("contact.form.subjectOptions.partnership")}</option>
                        <option value="feedback">{t("contact.form.subjectOptions.feedback")}</option>
                        <option value="other">{t("contact.form.subjectOptions.other")}</option>
                      </select>
                      {errors.subject && (
                        <span className="flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-sm font-medium text-[var(--text-secondary)]">
                        {t("contact.form.messageLabel")} <span className="text-[var(--brand-primary)]">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange("message")}
                        placeholder={t("contact.form.messagePlaceholder")}
                        className={`resize-none rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--brand-primary)]/40 ${
                          errors.message
                            ? "border-red-500/60"
                            : "border-white/10 hover:border-white/20 focus:border-[var(--brand-primary)]/50"
                        }`}
                      />
                      {errors.message && (
                        <span className="flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {formState === "error" && (
                      <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {t("contact.form.errorGeneral")}
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={formState === "submitting"}
                      whileHover={{ scale: formState === "submitting" ? 1 : 1.02 }}
                      whileTap={{ scale: formState === "submitting" ? 1 : 0.98 }}
                      className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--brand-primary-fg)] shadow-[0_0_24px_-4px_var(--brand-primary)] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {formState === "submitting" ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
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

          {/* Sidebar: channels + response time */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/8 bg-white/4 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.18)] backdrop-blur-sm">
                <h2 className="mb-5 text-base font-semibold text-[var(--text-primary)]">
                  {t("contact.channels.heading")}
                </h2>
                <ul className="flex flex-col gap-4">
                  {CONTACT_CHANNELS.map((ch) => (
                    <li key={ch.label}>
                      <a
                        href={ch.href}
                        target={ch.href.startsWith("http") ? "_blank" : undefined}
                        rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-all duration-200 hover:border-[var(--brand-primary)]/20 hover:bg-[var(--brand-primary)]/5"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-primary)]/12 text-[var(--brand-primary)] transition-colors group-hover:bg-[var(--brand-primary)]/20">
                          <ch.icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium text-[var(--text-primary)]">{ch.label}</span>
                          <span className="text-xs font-medium text-[var(--brand-primary)]">{ch.value}</span>
                          <span className="text-xs leading-relaxed text-[var(--text-secondary)]">{ch.description}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-2xl border border-[var(--brand-primary)]/20 bg-[var(--brand-primary)]/6 p-6">
                <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
                  {t("contact.responseTime.heading")}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t("contact.responseTime.body")}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="text-xs font-medium text-emerald-400">{t("contact.responseTime.status")}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}