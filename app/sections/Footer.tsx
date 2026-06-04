"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, GitBranch, ExternalLink, FileText, ArrowUpRight } from "lucide-react";

const CONTACTS = [
  {
    icon: Mail,
    label: "Email",
    value: "harshalgalande9@gmail.com",
    href: "mailto:harshalgalande9@gmail.com",
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "in/harshalgalande",
    href: "https://linkedin.com/in/harshalgalande",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "@Harshalx07",
    href: "https://github.com/Harshalx07",
  },
  {
    icon: FileText,
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
  },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative z-10 w-full"
      style={{ padding: "clamp(60px, 8vw, 100px) 0" }}
    >
      <div className="mx-auto w-[calc(100vw-48px)]">
        <div className="rmx-grid">
          <motion.div
            className="col-span-12"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card p-6 sm:p-8 md:p-10">
              <p className="mono-label mb-5 text-[#ffffff]">Get in touch</p>
              <h2
                className="glow-text mb-4 font-bold leading-[1] tracking-[-0.02em]"
                style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
              >
                Stay in the loop
              </h2>
              <p className="mb-10 max-w-[480px] text-[16px] leading-[1.4] text-[#dee2e6]/70">
                Whether you want to talk DevOps, cloud infrastructure, or
                potential opportunities — I&apos;d love to hear from you.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CONTACTS.map((item, i) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex flex-col justify-between gap-6 rounded-[28px] border border-[#dee2e6]/15 bg-[#141418] p-5 transition-all duration-300 hover:border-[#dee2e6]/30 hover:bg-[#1a1a20] hover:-translate-y-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="rounded-full border border-[#dee2e6]/15 p-2.5 transition-colors group-hover:border-[#dee2e6]/30">
                          <Icon
                            size={18}
                            strokeWidth={1.5}
                            className="text-[#dee2e6]"
                          />
                        </div>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          className="text-[#dee2e6]/40 transition-all group-hover:text-[#dee2e6] group-hover:rotate-12"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] uppercase tracking-[0.15em] text-[#dee2e6]/40">
                          {item.label}
                        </span>
                        <span className="text-[15px] font-medium text-[#dee2e6] break-all">
                          {item.value}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-12 flex w-[calc(100vw-48px)] max-w-5xl flex-col items-center gap-3 border-t border-[#dee2e6]/10 pt-8 text-center sm:flex-row sm:justify-between">
        <span className="text-[11px] uppercase tracking-[0.15em] text-[#dee2e6]/40">
          &copy; {new Date().getFullYear()} Harshal Galande
        </span>
        <span className="text-[11px] uppercase tracking-[0.15em] text-[#dee2e6]/40">
          Designed & built in Pune
        </span>
      </div>
    </footer>
  );
}
