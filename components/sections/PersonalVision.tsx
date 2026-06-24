"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const VISION_POINTS = [
  {
    icon: "→",
    title: "Proactive, not reactive.",
    body: "We stop waiting for a diagnosis before we start paying attention. The data is available now. The tools exist. The gap is intention.",
    accent: "#2FA37C",
  },
  {
    icon: "→",
    title: "Measured, not marketed.",
    body: "Wellness products will be expected to show their evidence. 'Natural' will have to mean 'proven.' Trust will need receipts.",
    accent: "#C8A96E",
  },
  {
    icon: "→",
    title: "Indian on its own terms.",
    body: "Traditional knowledge held to modern instruments — affordable and ordinary. Ayurveda and CGMs coexist. That's the future.",
    accent: "#0E5C57",
  },
];

const FUTURE_PILLARS = [
  {
    number: "01",
    title: "Evidence library",
    body: "Building India's first open-access CGM self-observation dataset for natural wellness supplements.",
  },
  {
    number: "02",
    title: "Product line expansion",
    body: "Beyond glucose — moving into sleep, stress, and metabolic co-factors. All measured. All founder-tested first.",
  },
  {
    number: "03",
    title: "Accessible pricing",
    body: "Premium quality at everyday Indian price points. Not a luxury. A default.",
  },
];

// Default export — matches your local 222-line file.
// Named exports below keep backward-compat with any page.tsx that uses { Personal } or { Vision }.
export default function PersonalVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Parallax dark background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: yBg }}
        aria-hidden="true"
      >
        <Image
          src="/images/priyanshu-rooftop.png"
          alt="Priyanshu Chauhan — Vision"
          fill
          className="object-cover object-center"
          quality={85}
          priority={false}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(11,20,19,0.92) 0%, rgba(14,92,87,0.70) 50%, rgba(11,20,19,0.92) 100%)",
          }}
        />
      </motion.div>

      {/* Noise texture */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="section-padding relative z-10">
        <div className="section-container">
          {/* Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="text-center mb-16"
          >
            <div className="eyebrow mb-4" style={{ color: "rgba(47,163,124,0.9)" }}>
              The Vision
            </div>
            <h2
              className="font-bold text-white mb-4"
              style={{ fontSize: "clamp(2.25rem, 6vw, 4rem)", lineHeight: 1.1 }}
            >
              What does{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #2FA37C, #C8A96E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                healthcare
              </span>
              <br />
              look like in 2035?
            </h2>
            <p
              className="text-lg max-w-lg mx-auto leading-relaxed"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              The direction is fixed. The question is how fast India gets there.
            </p>
          </motion.div>

          {/* Vision cards — glassmorphism */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {VISION_POINTS.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="vision-card"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center mb-4 font-bold text-sm"
                  style={{ background: `${v.accent}25`, color: v.accent }}
                >
                  {v.icon}
                </div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: "rgba(255,255,255,0.9)" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="text-center mb-16"
          >
            <p
              className="font-medium italic mb-4"
              style={{
                fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                color: "rgba(255,255,255,0.85)",
                maxWidth: "640px",
                margin: "0 auto 1rem",
              }}
            >
              &ldquo;That&rsquo;s the India I&rsquo;m building Beyond Bound for.&rdquo;
            </p>
            <cite
              className="not-italic text-sm font-medium"
              style={{ color: "rgba(47,163,124,0.85)" }}
            >
              — Priyanshu Chauhan, Founder &amp; Director, Beyond Bound®
            </cite>
          </motion.blockquote>

          {/* Future pillars */}
          <div
            className="grid md:grid-cols-3 gap-px rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {FUTURE_PILLARS.map((p, i) => (
              <motion.div
                key={p.number}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="p-6"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <span
                  className="block text-xs font-bold tracking-widest mb-3"
                  style={{
                    color: "#2FA37C",
                    fontFamily: "var(--font-geist-mono, monospace)",
                  }}
                >
                  {p.number}
                </span>
                <h3 className="text-base font-semibold mb-2 text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Named re-exports for backward compat — page.tsx versions that import
// { Personal } or { Vision } will also work without errors.
export { PersonalVision as Personal, PersonalVision as Vision };