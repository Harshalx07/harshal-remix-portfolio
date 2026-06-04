"use client";

import { motion } from "framer-motion";
import { Mail, GitBranch, ExternalLink, FileText, ChevronDown } from "lucide-react";

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:harshalgalande9@gmail.com",
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    href: "https://linkedin.com/in/harshalgalande",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    href: "https://github.com/Harshalx07",
  },
  {
    icon: FileText,
    label: "Resume",
    href: "/resume.pdf",
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 text-center"
      style={{
        paddingTop: "clamp(128px, 92px + 7vw, 188px)",
        paddingBottom: "clamp(80px, 10vw, 120px)",
      }}
    >
      <motion.div
        className="flex max-w-[920px] flex-col items-center gap-6 sm:gap-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Label */}
        <motion.p
          className="mono-label text-[#dee2e6]/70"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          DevOps Engineer · Pune, India
        </motion.p>

        {/* Heading */}
        <motion.h1
          className="glow-text max-w-[920px] font-bold leading-[1] tracking-[-0.03em] text-balance"
          style={{
            fontSize: "clamp(42px, 6vw, 84px)",
            fontFamily: "var(--rmx-font-family-sans)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Harshal Galande
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="max-w-[560px] text-[16px] leading-[1.5] tracking-[-0.01em] text-[#dee2e6]/80 text-balance"
          style={{ fontFamily: "var(--rmx-font-family-sans)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          DevOps Engineer with 6 months of production internship experience.
          I build CI/CD pipelines, orchestrate Kubernetes clusters, provision
          cloud infrastructure with Terraform, and cut incident response time
          from hours to minutes.
        </motion.p>

        {/* Contact pills */}
        <motion.div
          className="mt-2 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {CONTACT_LINKS.map((link) => {
            const Icon = link.icon;
            const isExternal = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="pill-button"
              >
                <Icon size={16} strokeWidth={2} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to next section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#dee2e6]/60 transition hover:text-[#dee2e6]">
          Scroll
        </span>
        <div className="relative h-12 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 w-full bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>
        <ChevronDown size={14} className="text-[#dee2e6]/40" />
      </motion.a>
    </section>
  );
}
