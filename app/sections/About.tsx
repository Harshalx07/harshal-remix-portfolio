"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const CODE_SNIPPET = `resource "aws_instance" "web" {
  ami           = "ami-0c55b159"
  instance_type = "t3.micro"

  tags = {
    Name = "harshal-portfolio"
    Env  = "production"
  }
}`;

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 w-full"
      style={{ padding: "clamp(80px, 10vw, 120px) 0" }}
    >
      <div className="mx-auto w-[calc(100vw-48px)]">
        <div className="rmx-grid">
          {/* Left: Summary card */}
          <motion.div
            className="glass-card col-span-12 md:col-span-5 p-6 sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="mono-label mb-5 text-[#ffffff]">
              Professional Summary
            </p>
            <h2
              className="glow-text mb-6 font-bold leading-[1] tracking-[-0.02em] whitespace-pre-line"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              Bridging code{"\n"}and cloud
            </h2>
            <p className="text-[16px] leading-[1.4] tracking-[-0.008px] text-[#dee2e6]/80">
              DevOps Engineer with 6 months of production internship experience
              and 4 end-to-end infrastructure projects covering CI/CD automation,
              Kubernetes orchestration, and Infrastructure as Code on AWS and GCP.
              Compressed release cycles from 2 hours to 15 minutes using Jenkins
              and GitHub Actions. Provisioned cloud-native environments from zero
              to live in under 10 minutes with Terraform. Reduced MTTD from hours
              to under 5 minutes via Prometheus and Grafana. AWS Cloud Practitioner
              certified.
            </p>
          </motion.div>

          {/* Right: Code card */}
          <motion.div
            className="glass-card col-span-12 md:col-span-7 p-6 sm:p-8"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="mono-label mb-5 text-[#ffffff]">
              Infrastructure as Code
            </p>
            <pre
              className="overflow-x-auto text-[13px] leading-[1.6] font-mono text-[#ffffff] whitespace-pre"
              style={{ tabSize: 2 }}
            >
              <code>
                {CODE_SNIPPET.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    <span style={{ color: "#2dacf9" }}>
                      {line.match(/^\s*(resource|tags|Name|Env)\b/)?.[0] || ""}
                    </span>
                    <span style={{ color: "#7ce95a" }}>
                      {line.match(/".*?"/)?.[0] || ""}
                    </span>
                    <span>{line.replace(/(".*?"|resource|tags|Name|Env)/g, "")}</span>
                  </span>
                ))}
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
