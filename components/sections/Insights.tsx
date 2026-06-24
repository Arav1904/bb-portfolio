"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Linkedin } from "lucide-react";

const INSIGHTS = [
  {
    type: "Self-observation",
    title: "Self-observation Season 2: same food, with Glycomics",
    body: "What a continuous glucose monitor shows when the only variable that changes is the formulation — a steadier post-meal curve, no sudden drop.",
    source: "LinkedIn · Beyond Bound®",
    href: "https://www.linkedin.com/in/priyanshu-chauhan-963981212/",
    accent: "#2FA37C",
  },
  {
    type: "Perspective",
    title: "Why metabolic health is India's quiet epidemic",
    body: "Irregular meals, more sugar, more sitting. The case for gentle, daily, measured prevention over aggressive intervention.",
    source: "LinkedIn · Beyond Bound®",
    href: "https://www.linkedin.com/in/priyanshu-chauhan-963981212/",
    accent: "#C8A96E",
  },
  {
    type: "Field note",
    title: "Ayurveda, meet the glucose monitor",
    body: "Holding traditional wellness knowledge to modern measurement — and why that combination, done honestly, is the opportunity.",
    source: "LinkedIn · Beyond Bound®",
    href: "https://www.linkedin.com/in/priyanshu-chauhan-963981212/",
    accent: "#0E5C57",
  },
];

export default function Insights() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="insights" className="section-padding" style={{ background: "var(--bg-2)" }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <div className="eyebrow mb-4">Field notes & perspectives</div>
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", color: "var(--text-primary)" }}
            >
              Thinking out loud, in public.
            </h2>
          </div>
          <a
            href="https://www.linkedin.com/in/priyanshu-chauhan-963981212/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity flex-shrink-0"
            style={{ color: "var(--sprout)" }}
          >
            <Linkedin size={16} />
            More on LinkedIn
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {INSIGHTS.map((insight, i) => (
            <motion.a
              key={insight.title}
              href={insight.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="insight-card group"
            >
              {/* Type label */}
              <span
                className="text-xs font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full self-start"
                style={{ background: `${insight.accent}15`, color: insight.accent }}
              >
                {insight.type}
              </span>

              <h3
                className="text-base font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {insight.title}
              </h3>

              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-secondary)" }}>
                {insight.body}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t"
                style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center gap-2">
                  <Linkedin size={12} style={{ color: "var(--text-muted)" }} />
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {insight.source}
                  </span>
                </div>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: insight.accent }}
                />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
            Self-observation notes, market perspectives, and founder reflections — published regularly.
          </p>
          <a
            href="https://www.linkedin.com/in/priyanshu-chauhan-963981212/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Linkedin size={16} />
            Follow on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}