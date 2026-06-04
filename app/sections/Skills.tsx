"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SKILL_GROUPS = [
  {
    label: "CI/CD & GitOps",
    items: [
      "Jenkins",
      "GitHub Actions",
      "ArgoCD",
      "GitOps",
      "Jenkinsfile",
      "Git",
      "GitHub",
      "YAML",
    ],
  },
  {
    label: "Containers & Kubernetes",
    items: [
      "Docker",
      "Kubernetes",
      "Amazon EKS",
      "GKE",
      "Helm",
      "Horizontal Pod Autoscaler",
    ],
  },
  {
    label: "Infrastructure as Code",
    items: [
      "Terraform",
      "Ansible",
      "EC2",
      "S3",
      "VPC",
      "IAM",
      "ELB",
      "RDS",
      "Auto Scaling",
    ],
  },
  {
    label: "Cloud Platforms",
    items: [
      "AWS",
      "GCP",
      "Azure",
      "CloudWatch",
    ],
  },
  {
    label: "DevSecOps & Monitoring",
    items: [
      "Prometheus",
      "Grafana",
      "Trivy",
      "OPA",
      "Aqua Security",
      "Custom Alerting",
    ],
  },
  {
    label: "Scripting & OS",
    items: [
      "Python",
      "Bash / Shell",
      "Linux Administration",
      "NGINX",
      "TCP/IP",
      "DNS",
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 w-full"
      style={{ padding: "clamp(80px, 10vw, 120px) 0" }}
    >
      <div className="mx-auto w-[calc(100vw-48px)]">
        <div className="rmx-grid">
          <motion.div
            className="glass-card col-span-12 md:col-span-12 p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="mono-label mb-5 text-[#ffffff]">Technical Skills</p>
            <h2
              className="glow-text mb-10 font-bold leading-[1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              Tools I work with
            </h2>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group, i) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                >
                  <p className="mono-label mb-4 text-[#dee2e6]/60">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dee2e6]/15 bg-[#dee2e6]/[0.03] px-3 py-1 text-sm text-[#dee2e6]/80 transition-colors hover:border-[#dee2e6]/40 hover:text-[#dee2e6]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
