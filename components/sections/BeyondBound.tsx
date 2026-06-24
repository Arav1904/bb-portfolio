"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ExternalLink, CheckCircle, Leaf, FlaskConical, BarChart3 } from "lucide-react";

const APPROACH = [
  {
    icon: BarChart3,
    title: "Measure first",
    body: "Start with the body's own rhythm, not a crash protocol.",
    color: "#2FA37C",
  },
  {
    icon: FlaskConical,
    title: "Test on the founder",
    body: "CGM worn daily before asking anyone else to try it.",
    color: "#C8A96E",
  },
  {
    icon: CheckCircle,
    title: "Careful claims",
    body: "Say only what can be defended — honest labels, published data.",
    color: "#0E5C57",
  },
  {
    icon: Leaf,
    title: "Nature-led formula",
    body: "Science-led ingredients, Ayurveda-inspired, third-party tested.",
    color: "#2FA37C",
  },
];

export default function BeyondBound() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="beyond-bound" className="section-padding" style={{ background: "var(--bg-2)" }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-14"
        >
          <div className="eyebrow mb-4">The company</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-xl">
              <h2
                className="font-bold mb-4"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--text-primary)" }}
              >
                Beyond Bound®
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                A science-led wellness brand for everyday India — starting where the quiet
                damage starts: metabolism.
              </p>
            </div>
            <div>
              <span
                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: "rgba(47,163,124,0.12)", color: "var(--sprout)" }}
              >
                Beyond Bound® — Registered Brand · India
              </span>
            </div>
          </div>
        </motion.div>

        {/* Two-column: company info + product card */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Left: mission, vision, approach */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            {/* Photo */}
            <div className="relative rounded-2xl overflow-hidden mb-8 aspect-[4/3]"
              style={{ border: "1px solid var(--border)" }}>
              <Image
                src="/images/priyanshu-desk.png"
                alt="Priyanshu Chauhan working alongside Beyond Bound products"
                fill
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(11,20,19,0.6), transparent 60%)",
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-sm">Priyanshu Chauhan</p>
                <p className="text-white/60 text-xs">Founder & Director, Beyond Bound®</p>
              </div>
            </div>

            {/* Mission / Vision */}
            <div className="space-y-5">
              <div className="rounded-xl p-4 border"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--sprout)" }}>
                  Mission
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Make trustworthy, science-led wellness a default — not a luxury — for people who
                  want to stay ahead of their health rather than react to it.
                </p>
              </div>
              <div className="rounded-xl p-4 border"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--gold)" }}>
                  Vision
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  An India where metabolic care is normal, measured, and affordable, and where
                  &lsquo;natural&rsquo; and &lsquo;evidence-based&rsquo; are no longer opposites.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Product card (Seed.com style) + approach */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="space-y-6"
          >
            {/* Glycomics product card */}
            <div className="product-card">
              <div className="relative aspect-video overflow-hidden"
                style={{ background: "linear-gradient(135deg, #0B1413, #152120)" }}>
                {/* Product placeholder / image area */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, #0E5C57, #2FA37C)" }}
                    >
                      <span className="text-white text-2xl font-bold">G</span>
                    </div>
                    <span className="text-white/60 text-sm font-medium">Glycomics™</span>
                  </div>
                </div>
                {/* Live badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(47,163,124,0.2)", color: "#2FA37C",
                      border: "1px solid rgba(47,163,124,0.3)" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Live on Amazon.in
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                      Glycomics™
                    </h3>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                      Natural Glucose Metabolism Support · 60 capsules
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  A thoughtfully designed wellness supplement made with nature-inspired, science-led
                  ingredients, formulated to support metabolic health and healthy glucose balance as
                  part of a balanced lifestyle — without extreme or aggressive approaches.
                </p>

                {/* CGM note */}
                <div
                  className="rounded-xl p-3 mb-4"
                  style={{ background: "rgba(47,163,124,0.08)", border: "1px solid rgba(47,163,124,0.15)" }}
                >
                  <p className="text-xs leading-relaxed" style={{ color: "var(--sprout)" }}>
                    <strong>Founder self-observation:</strong> In the founder&rsquo;s own continuous-glucose
                    self-observation: same food, with Glycomics — a steadier post-meal pattern, no
                    sudden drop, no hypoglycemia.
                  </p>
                </div>

                <a
                  href="https://www.amazon.in/Beyond-Bound-Glycomics-Metabolism-Capsules/dp/B0GFP3VFPT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  View on Amazon.in
                  <ExternalLink size={14} />
                </a>

                <p className="text-xs mt-3 text-center" style={{ color: "var(--text-muted)" }}>
                  Glycomics™ is a wellness supplement. Not intended to diagnose, treat, cure, or
                  prevent any disease.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* The approach (4 cards) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <h3
            className="text-base font-semibold mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            The approach: measure first, market second
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APPROACH.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.08, duration: 0.6 }}
                  className="focus-card"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${a.color}15` }}
                  >
                    <Icon size={18} style={{ color: a.color }} />
                  </div>
                  <h4 className="text-sm font-semibold mb-1.5" style={{ color: "var(--text-primary)" }}>
                    {a.title}
                  </h4>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {a.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}