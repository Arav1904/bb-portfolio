"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Activity, Eye, Package, Leaf,
  ShieldCheck, Users
} from "lucide-react";

const FOCUS_AREAS = [
  {
    icon: Activity,
    title: "Metabolic wellness",
    body: "Daily, non-aggressive support for healthy glucose balance — built for irregular, modern Indian routines rather than extreme protocols.",
    proof: "Glycomics™ — the flagship product line",
    color: "#2FA37C",
  },
  {
    icon: Eye,
    title: "Evidence & self-observation",
    body: "Continuous-glucose-monitor experiments on the founder first: same meals, with and without the formulation, published openly.",
    proof: "Self-Observation, now in Season 2",
    color: "#C8A96E",
  },
  {
    icon: Package,
    title: "Formulation & product development",
    body: "Nature-inspired, science-led ingredients turned into a stable, repeatable consumer product — not a one-off lab promise.",
    proof: "From bench to a shippable 60-count pack",
    color: "#0E5C57",
  },
  {
    icon: Leaf,
    title: "Ayurveda, met with modern evidence",
    body: "Respecting traditional Indian wellness knowledge while holding it to contemporary measurement and honest labelling.",
    proof: "Engagement with the All India Institute of Ayurveda",
    color: "#2FA37C",
  },
  {
    icon: ShieldCheck,
    title: "Brand & trust building",
    body: "A registered healthcare brand built on careful claims — the discipline of saying only what can be defended.",
    proof: "Beyond Bound® — a brand people can question",
    color: "#C8A96E",
  },
  {
    icon: Users,
    title: "Entrepreneurship & mentorship",
    body: "Translating a science-and-business education into a working company, and bringing students into the build through real projects.",
    proof: "Internship & live-project program",
    color: "#0E5C57",
  },
];

export default function Focus() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="focus" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-14"
        >
          <div className="eyebrow mb-4">Areas of focus</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", color: "var(--text-primary)" }}
            >
              What I build, and why it earns trust.
            </h2>
            <p className="text-sm max-w-xs" style={{ color: "var(--text-muted)" }}>
              Six areas, each with real proof behind it.
            </p>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FOCUS_AREAS.map((area, i) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 + i * 0.08,
                  duration: 0.7,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="focus-card group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${area.color}15` }}
                >
                  <Icon size={20} style={{ color: area.color }} />
                </div>

                <h3
                  className="text-base font-semibold mb-2 leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  {area.title}
                </h3>

                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {area.body}
                </p>

                <p
                  className="text-xs font-medium mt-auto"
                  style={{ color: area.color }}
                >
                  {area.proof}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}