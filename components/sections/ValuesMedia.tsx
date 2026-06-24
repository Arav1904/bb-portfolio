"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Play, Instagram } from "lucide-react";

const REEL_URL = "https://www.instagram.com/reel/DUNpGpFjFYv/";
// Embed URL for iframe
const REEL_EMBED = "https://www.instagram.com/reel/DUNpGpFjFYv/embed/";

const PROTOCOL_STATS = [
  { label: "CGM Season", value: "02", sub: "Active self-observation" },
  { label: "Method", value: "Founder-first", sub: "Same meals. Only variable: formulation" },
  { label: "Device", value: "CGM", sub: "Worn daily during season" },
  { label: "Data", value: "Live", sub: "Real-time glucose tracking" },
];

export default function ValuesMedia() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <section
      id="field-notes"
      className="section-padding"
      style={{ background: "var(--bg)" }}
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="max-w-xl mb-14"
        >
          <div className="eyebrow mb-4">In the field</div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", color: "var(--text-primary)" }}
          >
            The build happens in public.
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Priyanshu doesn&rsquo;t just theorise about metabolic wellness — he tests it on himself
            first, tracks every variable, and documents what the data actually shows. No
            polished claims. Just the work.
          </p>
        </motion.div>

        {/* Content: Phone frame + Stats */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Phone Frame (Seed.com inspired) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow effect behind phone */}
              <div
                className="absolute -inset-8 rounded-[60px] opacity-20 blur-2xl"
                style={{ background: "linear-gradient(135deg, #2FA37C, #0E5C57)" }}
                aria-hidden="true"
              />

              {/* Phone outer frame */}
              <div
                className="phone-frame relative w-full"
                style={{ maxWidth: "300px", aspectRatio: "9/19.5" }}
              >
                {/* Notch */}
                <div
                  className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-full z-10"
                  style={{ background: "rgba(255,255,255,0.12)" }}
                  aria-hidden="true"
                />

                {/* Screen */}
                <div className="absolute inset-2 rounded-[28px] overflow-hidden bg-black">
                  {/* Loading state */}
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                      style={{ background: "#0a0a0a" }}>
                      <div className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, #E1306C, #F77737)" }}>
                        <Instagram size={24} className="text-white" />
                      </div>
                      <div className="text-center">
                        <p className="text-white text-xs font-medium mb-1">
                          @beyondbound_glycomics
                        </p>
                        <p className="text-white/50 text-xs">CGM Self-Observation</p>
                      </div>
                    </div>
                  )}

                  {/* Instagram embed */}
                  <iframe
                    src={REEL_EMBED}
                    className="w-full h-full border-none"
                    title="Priyanshu Chauhan — CGM Self-Observation Reel"
                    loading="lazy"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    onLoad={() => setIframeLoaded(true)}
                    style={{ opacity: iframeLoaded ? 1 : 0, transition: "opacity 0.4s" }}
                  />
                </div>

                {/* Home indicator */}
                <div
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                  aria-hidden="true"
                />
              </div>

              {/* Watch on Instagram link */}
              <div className="text-center mt-4">
                <a
                  href={REEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-80"
                  style={{ color: "var(--sprout)" }}
                >
                  <Instagram size={14} />
                  Watch on Instagram
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Stats + Description */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="space-y-8"
          >
            {/* Protocol cards */}
            <div className="grid grid-cols-2 gap-4">
              {PROTOCOL_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.6 }}
                  className="rounded-2xl p-4 border"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <p
                    className="text-xs font-medium mb-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-base font-bold mb-1"
                    style={{
                      color: "var(--text-primary)",
                      fontFamily: "var(--font-geist-mono, monospace)",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {stat.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div
              className="founder-quote rounded-2xl"
              style={{ borderLeft: "3px solid var(--sprout)" }}
            >
              <p
                className="text-base leading-relaxed font-medium mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                &ldquo;If a product can&rsquo;t hold up to being measured on the founder first,
                it has no business being sold to anyone.&rdquo;
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--sprout)" }}>
                — Priyanshu Chauhan, Founder & Director, Beyond Bound®
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href={REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Play size={14} />
                Watch the reel
              </a>
              <a href="#beyond-bound" className="btn-outline">
                About the product →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}