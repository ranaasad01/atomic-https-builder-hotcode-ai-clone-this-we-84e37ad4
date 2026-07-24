"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, MessageCircle as Twitter, Code2 as Github, Mail } from 'lucide-react';
import { useTranslations } from "next-intl";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";

const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Examples", href: "/examples" },
      { label: "Changelog", href: "#" },
      { label: "Roadmap", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Video Tutorials", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Status Page", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About HotCode", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "hello@hotcode.ai", href: "mailto:hello@hotcode.ai" },
      { label: "Twitter / X: @hotcodeai", href: "https://twitter.com/hotcodeai" },
      { label: "GitHub: github.com/hotcodeai", href: "https://github.com/hotcodeai" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  const t = useTranslations();

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  };

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-[0_2px_8px_rgba(124,58,237,0.35)]">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-base bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xs">
              {APP_TAGLINE}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://twitter.com/hotcodeai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/8 transition-all duration-200"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/hotcodeai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/8 transition-all duration-200"
                aria-label="View our GitHub"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:hello@hotcode.ai"
                className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/8 transition-all duration-200"
                aria-label="Email us"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Link columns */}
          {footerColumns.map((col, colIdx) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: (colIdx + 1) * 0.07 }}
            >
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 tracking-wide uppercase">
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("mailto:") ||
                    link.href.startsWith("https://") ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith("https://") ? "_blank" : undefined}
                        rel={link.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                        className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={getLinkHref(link.href)}
                        className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-[var(--muted)]">
            {t("footer.copyright")}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}