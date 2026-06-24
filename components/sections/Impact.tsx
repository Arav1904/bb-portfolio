"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

/* Count-up hook */
function useCountUp(target: number, inView: boolean, duration = 1.6) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return controls.stop;
  }, [inView, target, duration]);

  return value;
}

const METRICS = [
  { target: 1,  label: "Flagship product", sub: "Glycomics™, live on Amazon.in", suffix: "" },
  { target: 2,  label: "Self-observation seasons", sub: "Founder-led CGM experiments", suffix: "" },
  { target: 60, label: "Capsules per pack", sub: "A full monthly cycle", suffix: "" },
  { target: 1,  label: "Industry showcase", sub: "BIRAC · CHEMTECH", suffix: "" },
];

/* SVG CGM Graph */
function CGMGraph({ inView }: { inView: boolean }) {
  // Illustrative data: time 0-180 mins
  // Base: high spike; With Glycomics: steadier curve
  const width = 600;
  const height = 220;
  const padL = 48, padR = 24, padT = 16, padB = 40;
  const gW = width - padL - padR;
  const gH = height - padT - padB;

  // Normalized glucose points (0 = low, 1 = max spike)
  const timePoints = [0, 15, 30, 45, 60, 75, 90, 120, 150, 180];
  const baseData   = [0.15, 0.25, 0.65, 0.95, 0.88, 0.75, 0.60, 0.42, 0.28, 0.18];
  const glycoData  = [0.15, 0.22, 0.50, 0.68, 0.65, 0.55, 0.45, 0.32, 0.22, 0.16];

  const xScale = (t: number) => padL + (t / 180) * gW;
  const yScale = (v: number) => padT + gH - v * gH;

  const toPath = (pts: number[][]) =>
    pts
      .map(([t, v], i) =>
        i === 0 ? `M ${xScale(t)} ${yScale(v)}` : `L ${xScale(t)} ${yScale(v)}`
      )
      .join(" ");

  const toArea = (pts: number[][], baseline: number) => {
    const linePart = pts
      .map(([t, v], i) =>
        i === 0 ? `M ${xScale(t)} ${yScale(v)}` : `L ${xScale(t)} ${yScale(v)}`
      )
      .join(" ");
    const [lastT] = pts[pts.length - 1];
    const [firstT] = pts[0];
    return (
      linePart +
      ` L ${xScale(lastT)} ${yScale(baseline)} L ${xScale(firstT)} ${yScale(baseline)} Z`
    );
  };

  const pairs = timePoints.map((t, i) => [t, baseData[i]]);
  const glycoPairs = timePoints.map((t, i) => [t, glycoData[i]]);

  const glAbels = ["0h", "1h", "2h", "3h"];
  const glTimes = [0, 60, 120, 180];
  const yLabels = ["High", "Mid", "Base"];
  const yVals   = [0.9, 0.5, 0.1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label="CGM self-observation graph: base vs Glycomics™ response"
    >
      <defs>
        <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#C8A96E" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="glycoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2FA37C" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2FA37C" stopOpacity="0" />
        </linearGradient>
        <clipPath id="graphClip">
          <rect x={padL} y={padT} width={gW} height={gH} />
        </clipPath>
        {/* Animated clip for reveal */}
        <clipPath id="animClip">
          <motion.rect
            x={padL}
            y={0}
            height={height}
            initial={{ width: 0 }}
            animate={inView ? { width: gW } : { width: 0 }}
            transition={{ delay: 0.4, duration: 2, ease: [0.19, 1, 0.22, 1] }}
          />
        </clipPath>
      </defs>

      {/* Grid lines */}
      {yVals.map((v, i) => (
        <line
          key={i}
          x1={padL}
          y1={yScale(v)}
          x2={padL + gW}
          y2={yScale(v)}
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeDasharray="4 4"
        />
      ))}

      {/* Y axis labels */}
      {yLabels.map((label, i) => (
        <text
          key={label}
          x={padL - 8}
          y={yScale(yVals[i]) + 4}
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.4"
          fontSize="10"
          fontFamily="var(--font-geist-mono, monospace)"
        >
          {label}
        </text>
      ))}

      {/* X axis labels */}
      {glAbels.map((label, i) => (
        <text
          key={label}
          x={xScale(glTimes[i])}
          y={height - 8}
          textAnchor="middle"
          fill="currentColor"
          fillOpacity="0.4"
          fontSize="10"
          fontFamily="var(--font-geist-mono, monospace)"
        >
          {label}
        </text>
      ))}

      {/* Meal marker */}
      <line
        x1={xScale(0)}
        y1={padT}
        x2={xScale(0)}
        y2={padT + gH}
        stroke="#C8A96E"
        strokeOpacity="0.4"
        strokeDasharray="3 3"
      />
      <text
        x={xScale(0) + 4}
        y={padT + 14}
        fill="#C8A96E"
        fillOpacity="0.7"
        fontSize="9"
        fontFamily="var(--font-geist-mono, monospace)"
      >
        Meal
      </text>

      {/* Base area + line */}
      <g clipPath="url(#animClip)">
        <path d={toArea(pairs, 0)} fill="url(#baseGrad)" />
        <path
          d={toPath(pairs)}
          fill="none"
          stroke="#C8A96E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Glycomics area + line */}
      <g clipPath="url(#animClip)">
        <path d={toArea(glycoPairs, 0)} fill="url(#glycoGrad)" />
        <path
          d={toPath(glycoPairs)}
          fill="none"
          stroke="#2FA37C"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Peak annotation */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.8, duration: 0.5 }}
      >
        <line
          x1={xScale(45)}
          y1={yScale(baseData[3])}
          x2={xScale(45)}
          y2={yScale(baseData[3]) - 20}
          stroke="#C8A96E"
          strokeOpacity="0.6"
          strokeDasharray="2 2"
        />
        <text
          x={xScale(45)}
          y={yScale(baseData[3]) - 24}
          textAnchor="middle"
          fill="#C8A96E"
          fontSize="9"
          fontFamily="var(--font-geist-mono, monospace)"
        >
          Peak spike
        </text>
        <text
          x={xScale(45) + 24}
          y={yScale(glycoData[3]) - 6}
          fill="#2FA37C"
          fontSize="9"
          fontFamily="var(--font-geist-mono, monospace)"
        >
          Steadier
        </text>
      </motion.g>
    </svg>
  );
}

function MetricCard({
  metric,
  inView,
  delay,
}: {
  metric: typeof METRICS[0];
  inView: boolean;
  delay: number;
}) {
  const count = useCountUp(metric.target, inView, 1.4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      className="metric-item border rounded-2xl"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="metric-number">{count}{metric.suffix}</div>
      <p className="text-sm font-semibold mt-2 mb-1" style={{ color: "var(--text-primary)" }}>
        {metric.label}
      </p>
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{metric.sub}</p>
    </motion.div>
  );
}

export default function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="impact" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-14"
        >
          <div className="eyebrow mb-4">The proof behind the product</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", color: "var(--text-primary)" }}
            >
              What the glucose monitor showed.
            </h2>
            <p className="text-sm max-w-xs" style={{ color: "var(--text-muted)" }}>
              Two seasons of self-observation — same meals, only variable changes.
            </p>
          </div>
        </motion.div>

        {/* Graph */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="graph-container mb-8"
        >
          {/* Season badge */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <div className="eyebrow mb-2">Now active</div>
              <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                Season 2
              </h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                CGM self-observation
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 rounded" style={{ background: "#C8A96E" }} />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Base</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 rounded" style={{ background: "#2FA37C" }} />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  With Glycomics™
                </span>
              </div>
            </div>
          </div>

          <CGMGraph inView={inView} />

          {/* Disclaimer */}
          <p
            className="text-xs mt-4 leading-relaxed"
            style={{ color: "var(--text-muted)", maxWidth: "520px" }}
          >
            Illustrative based on founder&rsquo;s continuous glucose monitor self-observation.
            Not a medical claim. Self-Observation Season 2 currently active.
          </p>
        </motion.div>

        {/* Protocol row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12"
        >
          {[
            { key: "Protocol", val: "Same meals" },
            { key: "Variable", val: "Formulation only" },
            { key: "Device", val: "CGM worn daily" },
            { key: "Source", val: "Founder-first" },
          ].map((item) => (
            <div
              key={item.key}
              className="rounded-xl p-3 text-center border"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>
                {item.key}
              </p>
              <p
                className="text-sm font-bold"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-geist-mono, monospace)",
                }}
              >
                {item.val}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Metrics grid */}
        <div className="mb-4">
          <p className="text-sm font-semibold mb-6" style={{ color: "var(--text-secondary)" }}>
            Small numbers, honestly counted.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {METRICS.map((m, i) => (
              <MetricCard key={m.label} metric={m} inView={inView} delay={0.4 + i * 0.1} />
            ))}
          </div>
        </div>

        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          ✓ All figures above are verified and reflect real business activities.
        </p>
      </div>
    </section>
  );
}