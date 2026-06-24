"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

/**
 * VideoHero — Sahil Bloom-style fullscreen cinematic video hero.
 *
 * Design principles:
 * - Full-viewport video background with brightness + desaturation filter
 * - Heavy gradient overlay (bottom fade into page bg for seamless handoff)
 * - Scroll-parallax: text rises slower than scroll (Sahil Bloom effect)
 * - Content fades out as user scrolls into next section
 * - Bouncing scroll indicator disappears once scrolling starts
 * - Dark-mode: video + overlays remain dark regardless of theme
 * - Video: /public/videos/hero.mp4 (copy Hero_Section.mp4 there)
 */

const CREDENTIALS = [
  { icon: "🌿", label: "Founder & Director", sub: "Beyond Bound®" },
  { icon: "🎓", label: "MBA Healthcare", sub: "K J Somaiya, Mumbai" },
  { icon: "🌾", label: "B.Sc Agriculture", sub: "MJP Rohilkhand" },
  { icon: "📊", label: "Metabolic Wellness", sub: "Glycomics™" },
];

export function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  // Parallax: text rises at 40% of scroll speed (Sahil Bloom effect)
  const yText = useTransform(scrollY, [0, 700], [0, -90]);
  // Fade content as user scrolls away
  const opacity = useTransform(scrollY, [0, 450], [1, 0]);
  // Slight scale-down on scroll
  const scale = useTransform(scrollY, [0, 700], [1, 0.97]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.play().catch(() => {
      // Autoplay blocked — poster image shows as fallback
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.9, ease: [0.19, 1, 0.22, 1] as const },
  });

  return (
    <section
      id="top"
      aria-label="Priyanshu Chauhan — Founder & Director, Beyond Bound®"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden",
      }}
    >
      {/* ─── Video Background ─────────────────────────────── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/priyanshu-portrait.png"
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          zIndex: 0,
          // Sahil Bloom style — desaturated, dark
          filter: "brightness(0.60) saturate(0.75)",
        }}
      >
        {/* Place Hero_Section.mp4 at /public/videos/hero.mp4 */}
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* ─── Gradient Overlay ──────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to bottom, rgba(11,20,19,0.30) 0%, rgba(11,20,19,0.10) 35%, rgba(11,20,19,0.50) 70%, rgba(11,20,19,0.88) 88%, var(--bg, #0B1413) 100%)",
        }}
      />

      {/* ─── Bottom Transition Gradient ──────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: -2,
          left: 0,
          right: 0,
          height: 200,
          zIndex: 2,
          background: "linear-gradient(to bottom, transparent, var(--bg, #FAFAF8))",
          pointerEvents: "none",
        }}
      />

      {/* ─── Parallax Content ─────────────────────────────── */}
      <motion.div
        style={{ y: yText, opacity, scale }}
        aria-label="Hero content"
        className="vh-content"
      >
        <div className="vh-container">
          {/* Eyebrow */}
          <motion.div {...fadeUp(0.2)} className="vh-eyebrow">
            <span>● Now building</span>
            <span className="vh-eyebrow-sep">Glycomics™ · metabolic wellness</span>
          </motion.div>

          {/* Name */}
          <motion.h1 {...fadeUp(0.38)} className="vh-name">
            Priyanshu
            <br />
            Chauhan
          </motion.h1>

          {/* Tagline */}
          <motion.p {...fadeUp(0.55)} className="vh-tagline">
            A healthcare founder building evidence-driven wellness
            products that earn trust the slow way: by measuring them.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.70)} className="vh-ctas">
            <a href="#beyond-bound" className="vh-btn-primary">
              Explore the work
            </a>
            <a href="#contact" className="vh-btn-outline">
              Connect
            </a>
          </motion.div>

          {/* Credential Chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="vh-chips"
          >
            {CREDENTIALS.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.95 + i * 0.08, duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                className="vh-chip"
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
                <span className="vh-chip-dot">·</span>
                <span className="vh-chip-sub">{c.sub}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ─── Scroll Indicator ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.40)",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={13} style={{ color: "rgba(255,255,255,0.38)" }} />
        </motion.div>
      </motion.div>

      {/* ─── Scoped styles ─────────────────────────────────── */}
      <style jsx>{`
        .vh-content {
          position: absolute;
          inset: 0;
          z-index: 3;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .vh-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 clamp(1.25rem, 5vw, 4rem);
          padding-top: clamp(5rem, 12vh, 9rem);
          max-width-inner: 680px;
        }

        /* Eyebrow */
        .vh-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          color: rgba(255,255,255,0.55);
          font-size: 0.7rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-weight: 500;
        }
        .vh-eyebrow-sep {
          color: rgba(255,255,255,0.32);
          letter-spacing: 0.18em;
        }

        /* Name */
        .vh-name {
          font-size: clamp(3rem, 9vw, 7.5rem);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin-bottom: 1.25rem;
          font-family: var(--font-geist, var(--font-inter, sans-serif));
        }

        /* Tagline */
        .vh-tagline {
          font-size: clamp(1rem, 2.2vw, 1.3rem);
          color: rgba(255,255,255,0.72);
          line-height: 1.65;
          max-width: 520px;
          margin-bottom: 2rem;
        }

        /* CTAs */
        .vh-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
        }

        .vh-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.875rem 2rem;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.9375rem;
          background: #ffffff;
          color: #0B1413;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background 200ms, transform 200ms, box-shadow 200ms;
        }
        .vh-btn-primary:hover {
          background: #F0EDE6;
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.28);
        }

        .vh-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.875rem 2rem;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.9375rem;
          background: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(255,255,255,0.38);
          cursor: pointer;
          text-decoration: none;
          transition: background 200ms, border-color 200ms, transform 200ms;
        }
        .vh-btn-outline:hover {
          background: rgba(255,255,255,0.10);
          border-color: rgba(255,255,255,0.70);
          transform: translateY(-2px);
        }

        /* Chips */
        .vh-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .vh-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.875rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: rgba(255,255,255,0.82);
          white-space: nowrap;
        }
        .vh-chip-dot {
          color: rgba(255,255,255,0.35);
          margin: 0 1px;
        }
        .vh-chip-sub {
          color: rgba(255,255,255,0.50);
        }

        @media (max-width: 480px) {
          .vh-name { font-size: clamp(2.5rem, 14vw, 3.5rem); }
          .vh-eyebrow-sep { display: none; }
          .vh-chip-sub { display: none; }
          .vh-chip-dot { display: none; }
        }
      `}</style>
    </section>
  );
}

export default VideoHero;