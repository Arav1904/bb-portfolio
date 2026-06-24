"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const JOURNEY = [
  {
    year: "'16",
    tag: "Roots",
    subtitle: "The foundation",
    title: "B.Sc Agriculture — Learning from the soil.",
    body: "Trained at Mahatma Jyotiba Phule Rohilkhand University, where the first principle was simple: living systems reward patience and punish shortcuts. Agriculture taught me that health starts at the molecular level — in the food we grow and the nutrition we consume.",
    org: "MJP Rohilkhand University",
    icon: "🌱",
    color: "#2FA37C",
  },
  {
    year: "'18",
    tag: "Corporate",
    subtitle: "Commercial scale",
    title: "Industry & market research at scale.",
    body: "Hands-on exposure at Patanjali Ayurved and Allied Market Research showed me how India actually buys wellness — and how often it is sold a promise no one ever measured. Distribution channels, pharma pipeline data, consumer behavior: strategy is meaningless without execution.",
    org: "Patanjali Ayurved · Allied Market Research",
    icon: "🏛️",
    color: "#0E5C57",
  },
  {
    year: "'20",
    tag: "MBA",
    subtitle: "Systems thinking",
    title: "K J Somaiya — turning instinct into discipline.",
    body: "An MBA from K J Somaiya Institute of Management, Mumbai. The more I studied healthcare systems, the more I noticed the gap: the industry was designed to manage sickness, not to build health. We were waiting for people to become patients before giving them guidance.",
    org: "K J Somaiya Institute of Management, Mumbai",
    icon: "🎓",
    color: "#C8A96E",
  },
  {
    year: "'22",
    tag: "The Gap",
    subtitle: "The insight",
    title: "The problem wasn't products. It was clarity.",
    body: "Reviewing market data and speaking to consumers showed me that wellness brands were trying to solve everything. Few focused deeply on metabolism. People were overwhelmed by conflicting advice, with no trusted destination for metabolic health.",
    org: "Market research · Consumer interviews",
    icon: "💡",
    color: "#2FA37C",
  },
  {
    year: "'23",
    tag: "Founding",
    subtitle: "The build",
    title: "Beyond Bound® — registered and built on evidence.",
    body: "Started Beyond Bound on one belief: people deserve health solutions they can verify. A registered brand focused entirely on metabolic health for everyday Indian life. Before asking anyone to trust it, I spent months wearing a continuous glucose monitor — my own glucose curve, openly tracked.",
    org: "Beyond Bound® — Registered Brand · India",
    icon: "🚀",
    color: "#0E5C57",
  },
  {
    year: "'24",
    tag: "Product",
    subtitle: "From thesis to shelf",
    title: "Glycomics™ — from formulation to self-observation.",
    body: "Developed Glycomics, a natural glucose-metabolism support formulation. Rather than building another generic wellness brand, I focused entirely on metabolic health. The formulation was tested on the founder first using a CGM — now running Self-Observation Season 2.",
    org: "Live on Amazon.in · Self-Observation Season 2",
    icon: "📦",
    color: "#2FA37C",
  },
  {
    year: "'25",
    tag: "Stage",
    subtitle: "Public proof",
    title: "BIRAC · CHEMTECH — into a serious research room.",
    body: "Presented at the Biotechnology Industry Research Assistance Council stall at CHEMTECH — putting an early-stage Indian wellness product into an industry-and-research room. Connected with the All India Institute of Ayurveda.",
    org: "BIRAC · CHEMTECH · AIIA",
    icon: "🏆",
    color: "#C8A96E",
  },
  {
    year: "Now",
    tag: "Vision",
    subtitle: "What's next",
    title: "Deepening evidence. Widening the vision.",
    body: "The goal isn't to build another supplement company. I want Beyond Bound to become a health brand where trust comes before marketing, evidence comes before claims, and people can turn to it for absolute clarity about their metabolic health.",
    org: "Beyond Bound® — the next decade",
    icon: "🔭",
    color: "#0E5C57",
    current: true,
  },
];

function JourneyItem({
  item,
  index,
  total,
}: {
  item: typeof JOURNEY[0];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="relative"
    >
      {/* Desktop: alternating layout */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_80px_1fr] lg:gap-8 items-start">
        {/* Left content */}
        <div className={isEven ? "text-right" : "opacity-0 pointer-events-none"}>
          {isEven && <JourneyCard item={item} align="right" />}
        </div>

        {/* Center: year dot line */}
        <div className="flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg border-4"
            style={{
              background: `${item.color}18`,
              borderColor: item.color,
              boxShadow: item.current
                ? `0 0 0 6px ${item.color}20, 0 0 20px ${item.color}30`
                : undefined,
            }}
          >
            {item.icon}
          </div>
          <span
            className="mt-2 text-xs font-bold tracking-wider"
            style={{
              fontFamily: "var(--font-geist-mono, monospace)",
              color: item.color,
            }}
          >
            {item.year}
          </span>
          {index < total - 1 && (
            <div
              className="w-px mt-3 flex-1"
              style={{
                height: "80px",
                background: `linear-gradient(to bottom, ${item.color}60, transparent)`,
              }}
            />
          )}
        </div>

        {/* Right content */}
        <div className={!isEven ? "" : "opacity-0 pointer-events-none"}>
          {!isEven && <JourneyCard item={item} align="left" />}
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="lg:hidden flex gap-4">
        <div className="flex flex-col items-center">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-base border-2 flex-shrink-0"
            style={{ borderColor: item.color, background: `${item.color}15` }}
          >
            {item.icon}
          </div>
          {index < total - 1 && (
            <div
              className="w-px mt-2"
              style={{
                flex: 1,
                minHeight: "32px",
                background: `linear-gradient(to bottom, ${item.color}60, transparent)`,
              }}
            />
          )}
        </div>

        <div className="pb-8 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-bold tracking-widest"
              style={{
                fontFamily: "var(--font-geist-mono, monospace)",
                color: item.color,
              }}
            >
              {item.year}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: `${item.color}18`, color: item.color }}
            >
              {item.tag}
            </span>
          </div>
          <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
            {item.title}
          </h3>
          <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>
            {item.body}
          </p>
          <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            {item.org}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function JourneyCard({
  item,
  align,
}: {
  item: typeof JOURNEY[0];
  align: "left" | "right";
}) {
  return (
    <div
      className="group rounded-2xl p-5 border transition-all duration-300 hover:shadow-lg mb-4"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        textAlign: align,
      }}
    >
      {/* Tag */}
      <div
        className={`flex items-center gap-2 mb-2 ${align === "right" ? "justify-end" : ""}`}
      >
        <span
          className="text-xs font-semibold tracking-wider px-2 py-0.5 rounded-full"
          style={{ background: `${item.color}18`, color: item.color }}
        >
          {item.tag}
        </span>
        {item.current && (
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: "rgba(47,163,124,0.15)", color: "#2FA37C" }}
          >
            ● Current
          </span>
        )}
      </div>

      <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
        {item.subtitle}
      </p>

      <h3 className="text-base font-semibold mb-2 leading-snug"
        style={{ color: "var(--text-primary)" }}>
        {item.title}
      </h3>

      <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
        {item.body}
      </p>

      <p className="text-xs font-medium" style={{ color: item.color }}>
        {item.org}
      </p>
    </div>
  );
}

export default function Journey() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="journey" className="section-padding" style={{ background: "var(--bg-2)" }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="eyebrow mb-4">The Story</div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--text-primary)" }}
          >
            The Journey
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Every step was necessary. Each one compounds into what Beyond Bound® is today.
          </p>
        </motion.div>

        {/* Timeline items */}
        <div className="space-y-4 lg:space-y-0 max-w-5xl mx-auto">
          {JOURNEY.map((item, i) => (
            <JourneyItem key={item.year} item={item} index={i} total={JOURNEY.length} />
          ))}
        </div>
      </div>
    </section>
  );
}