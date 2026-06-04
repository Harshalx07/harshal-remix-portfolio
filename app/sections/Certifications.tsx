"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, GraduationCap } from "lucide-react";

const CERTIFICATIONS = [
  {
    name: "AWS Cloud Practitioner",
    org: "Amazon Web Services",
    year: "2025",
  },
  {
    name: "AWS Solutions Architect — Virtual Job Simulation",
    org: "Forage",
    year: "2025",
  },
  {
    name: "Claude Code in Action",
    org: "Anthropic",
    year: "2025",
  },
  {
    name: "Multi-Cloud + DevOps with AI",
    org: "CloudDevOpsHub",
    year: "2026",
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Commerce (In Progress)",
    school: "YCMOU, Nashik",
    period: "2025 – 2028",
    coursework: "Python, Linux, Networking, DBMS, Git, Automation",
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative z-10 w-full"
      style={{ padding: "clamp(80px, 10vw, 120px) 0" }}
    >
      <div className="mx-auto w-[calc(100vw-48px)]">
        <div className="rmx-grid">
          {/* Certifications */}
          <motion.div
            className="glass-card col-span-12 md:col-span-7 p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <Award size={18} className="text-[#3992ff]" />
              <p className="mono-label text-[#ffffff]">Certifications</p>
            </div>
            <h2
              className="glow-text mb-8 font-bold leading-[1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              Credentials
            </h2>

            <div className="flex flex-col gap-5">
              {CERTIFICATIONS.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#dee2e6]/10 pb-4 last:border-0"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                >
                  <div>
                    <p className="text-[16px] font-medium text-[#ffffff]">
                      {cert.name}
                    </p>
                    <p className="text-[14px] text-[#dee2e6]/60">
                      {cert.org}
                    </p>
                  </div>
                  <span className="mono-label text-[#dee2e6]/40 shrink-0">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            className="glass-card col-span-12 md:col-span-5 p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <GraduationCap size={18} className="text-[#3992ff]" />
              <p className="mono-label text-[#ffffff]">Education</p>
            </div>
            <h2
              className="glow-text mb-8 font-bold leading-[1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              Learning
            </h2>

            <div className="flex flex-col gap-5">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-[16px] font-medium text-[#ffffff] mb-1">
                    {edu.degree}
                  </p>
                  <p className="text-[14px] text-[#dee2e6]/60 mb-2">
                    {edu.school} · {edu.period}
                  </p>
                  <p className="text-[14px] text-[#dee2e6]/70">
                    Coursework: {edu.coursework}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
