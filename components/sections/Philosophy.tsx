"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const PRINCIPLES = [
  {
    icon: "📊",
    title: "Measure",
    body: "Every claim earns its place by surviving a glucose monitor.",
  },
  {
    icon: "🔬",
    title: "Prove",
    body: "Self-observation first, then product. Trust by transparency.",
  },
  {
    icon: "🌱",
    title: "Build",
    body: "Slow, systemic change. The body's own rhythm, respected.",
  },
];

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="eyebrow mb-4">My Philosophy</div>
            <h2
              className="font-bold mb-6"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", color: "var(--text-primary)" }}
            >
              &ldquo;Health advice is easy to give. Trust is harder to earn.&rdquo;
            </h2>

            <div className="space-y-4 mb-8">
              {[
                "I came to healthcare from the soil, not the spreadsheet. A degree in agricultural science taught me that living systems respond to inputs slowly and honestly — you cannot rush a crop, and you cannot fake a harvest.",
                "Time at Patanjali Ayurved and in market research showed me how India actually buys wellness, and how often it's sold a promise no one ever measured.",
                "Those two lessons became Beyond Bound. India is quietly becoming a metabolic-health country — irregular meals, more sugar, more sitting — and most of the answers on the shelf are either aggressive or unproven.",
              ].map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.7 }}
                  className="leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Founding principle */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="founder-quote mb-8"
            >
              <p className="text-base font-medium" style={{ color: "var(--text-primary)" }}>
                &ldquo;If a product can&rsquo;t hold up to being measured on the founder first,
                it has no business being sold to anyone.&rdquo;
              </p>
            </motion.blockquote>

            {/* 3 principles */}
            <div className="grid grid-cols-3 gap-4">
              {PRINCIPLES.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.55 + i * 0.1, duration: 0.6 }}
                  className="text-center p-3 rounded-xl border"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  <div className="text-xl mb-1.5">{p.icon}</div>
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {p.title}
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {p.body}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            {/* Decorative background blob */}
            <div
              className="absolute -top-6 -right-6 w-48 h-48 rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--petrol)" }}
              aria-hidden="true"
            />

            <div className="relative rounded-2xl overflow-hidden img-petrol-overlay"
              style={{ border: "1px solid var(--border)" }}>
              <Image
                src="/images/priyanshu-window.png"
                alt="Priyanshu Chauhan in thought — philosophy portrait"
                width={600}
                height={750}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating quote chip */}
            <motion.div
              initial={{ opacity: 0, y: 16, x: 16 }}
              animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="absolute -bottom-4 -left-4 max-w-xs p-4 rounded-2xl shadow-xl"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <p className="text-xs font-medium italic mb-2" style={{ color: "var(--text-secondary)" }}>
                &ldquo;Health isn&rsquo;t something you can shortcut. You either earn it, or you fake it.&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "var(--petrol)" }}
                >
                  PC
                </div>
                <span className="text-xs font-medium" style={{ color: "var(--sprout)" }}>
                  Priyanshu Chauhan
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Key insights */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-20"
        >
          <h3
            className="text-sm font-semibold mb-6"
            style={{ color: "var(--text-muted)" }}
          >
            Key Insights · Lessons Learned
          </h3>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "MBA Foundation",
                body: "The biggest market gaps aren't in products — they're in trust and dedication.",
              },
              {
                num: "02",
                title: "Corporate Learning",
                body: "The market doesn't care about your strategy. It only responds to your execution.",
              },
              {
                num: "03",
                title: "Entrepreneurship",
                body: "A brand that does one thing and proves it will always outlast a brand that does everything.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex gap-4 p-4 rounded-xl border"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <span
                  className="text-2xl font-bold leading-none flex-shrink-0"
                  style={{
                    color: "var(--border-strong)",
                    fontFamily: "var(--font-geist-mono, monospace)",
                  }}
                >
                  {item.num}
                </span>
                <div>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </h4>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}