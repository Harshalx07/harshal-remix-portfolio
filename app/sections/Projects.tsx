"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FolderGit2 } from "lucide-react";

const PROJECTS = [
  {
    name: "Tetris v2",
    tech: "Jenkins, Docker, Kubernetes, ArgoCD, GitOps",
    description:
      "Engineered a Jenkins pipeline to build, tag, and push Docker images to Docker Hub and auto-update Kubernetes manifests via GitOps — complete deploy cycle under 3 minutes. Diagnosed and resolved an image-tag mismatch bug, restoring the pipeline to a production-ready state within the same sprint.",
  },
  {
    name: "CI/CD Pipeline — Java Spring Boot",
    tech: "Jenkins, Docker Multi-Stage, GitHub, Kubernetes",
    description:
      "Designed a multi-stage Docker build pipeline triggered on GitHub push via webhook — build reliability improved by 50% and Docker image size reduced by 60%, accelerating Kubernetes pull times across all nodes.",
  },
  {
    name: "E-Commerce Microservices on GKE",
    tech: "GKE, Java, Python, Go, .NET, Helm, HPA",
    description:
      "Deployed 6 independent microservices on GKE with Horizontal Pod Autoscaler and rolling updates — platform uptime improved by 70% through isolated, auto-scaling services managed via Helm.",
  },
  {
    name: "AWS Cloud Infrastructure — Terraform IaC",
    tech: "Terraform, EC2, VPC, RDS, ELB, IAM, Auto Scaling, S3",
    description:
      "Provisioned 40+ AWS resources across dev, staging, and production using reusable Terraform modules — deployment velocity up 65% with zero manual console clicks. Architected VPC with public/private subnets, NAT Gateway, ELB, and Auto Scaling for high availability.",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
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
              <FolderGit2 size={18} className="text-[#3992ff]" />
              <p className="mono-label text-[#ffffff]">Projects</p>
            </div>
            <h2
              className="glow-text mb-10 font-bold leading-[1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(30px, 4vw, 56px)" }}
            >
              What I have built
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROJECTS.map((project, i) => (
                <motion.div
                  key={project.name}
                  className="rounded-2xl border border-[#dee2e6]/10 bg-[#ffffff]/[0.03] p-5 sm:p-6 transition-colors hover:bg-[#ffffff]/[0.05] hover:border-[#dee2e6]/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                >
                  <p className="mono-label mb-3 text-[#3992ff]">
                    {project.tech}
                  </p>
                  <h3 className="mb-3 text-[18px] font-semibold leading-tight text-[#ffffff]">
                    {project.name}
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-[#dee2e6]/70">
                    {project.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
