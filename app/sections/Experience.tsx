"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const EXPERIENCES = [
  {
    role: "DevOps Engineer Intern",
    company: "CloudDevOpsHub",
    location: "Indore, India (Remote)",
    period: "Oct 2025 – Mar 2026",
    points: [
      "Built CI/CD pipelines from scratch using Jenkins and GitHub Actions, compressing a 2-hour manual release into a fully automated 15-minute pipeline with zero human intervention on release day.",
      "Containerized 5 microservices with Docker and deployed on self-built multi-node Kubernetes clusters, eliminating environment inconsistencies across dev, staging, and production — configuration drift reduced to zero.",
      "Engineered reusable Terraform modules (EC2, S3, VPC, IAM) replacing all manual AWS console workflows — new environments provisioned from zero to live in under 10 minutes.",
      "Deployed Prometheus and Grafana observability stack with custom alerting rules, cutting MTTD from hours to under 5 minutes; automated Linux admin tasks via Python and Bash saving 3 hours/week.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative z-10 w-full"
      style={{ padding: "clamp(80px, 10vw, 120px) 0" }}
    >
      <div className="mx-auto w-[calc(100vw-48px)]">
        <div className="rmx-grid">
          <motion.div
            className="glass-card col-span-12 p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <Briefcase size={18} className="text-[#3992ff]" />
              <p className="mono-label text-[#ffffff]">Professional Experience</p>
            </div>
            <h2
              className="glow-text mb-10 font-bold leading-[1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              Where I ship
            </h2>

            <div className="flex flex-col gap-10">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={exp.company + i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="border-t border-[#dee2e6]/10 pt-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                    <h3
                      className="font-semibold text-[#ffffff] text-[clamp(1.1rem,2vw,1.5rem)] leading-tight"
                    >
                      {exp.role}
                    </h3>
                    <span className="mono-label text-[#dee2e6]/50">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#dee2e6]/70 mb-5">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="text-[15px] leading-[1.5] text-[#dee2e6]/80 pl-4 relative"
                      >
                        <span className="absolute left-0 top-[0.5em] h-1 w-1 rounded-full bg-[#3992ff]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
