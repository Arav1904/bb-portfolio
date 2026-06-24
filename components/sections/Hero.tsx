"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  // Parallax: text rises slower than scroll (Sahil Bloom effect)
  const yText   = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale   = useTransform(scrollY, [0, 600], [1, 0.97]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.play().catch(() => {/* autoplay blocked — fallback poster shows */});
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const credentials = [
    { icon: "🌿", label: "Founder & Director", sub: "Beyond Bound®" },
    { icon: "🎓", label: "MBA Healthcare", sub: "K J Somaiya, Mumbai" },
    { icon: "🌾", label: "B.Sc Agriculture", sub: "MJP Rohilkhand" },
    { icon: "📊", label: "Metabolic Wellness", sub: "Glycomics™" },
  ];

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero-video-container"
      style={{ minHeight: "100svh" }}
    >
      {/* ── Background Video (Sahil Bloom style) ── */}
      <video
        ref={videoRef}
        className="hero-video"
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoLoaded(true)}
        aria-hidden="true"
      >
        {/* The uploaded Hero_Section.mp4 will be placed at /public/videos/hero.mp4 */}
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* ── Gradient overlays ── */}
      <div className="hero-video-overlay" aria-hidden="true" />

      {/* ── Bottom transition gradient to next section ── */}
      <div className="hero-transition-gradient" aria-hidden="true" />

      {/* ── Hero Content ── */}
      <motion.div
        style={{ y: yText, opacity, scale }}
        className="hero-content absolute inset-0 flex flex-col justify-center"
      >
        <div className="section-container w-full h-full flex flex-col justify-center">
          <div
            className="max-w-3xl pt-24 pb-12"
            style={{ paddingTop: "clamp(5rem, 12vh, 9rem)" }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium">
                ● Now building
              </span>
              <span className="text-white/40 text-xs tracking-widest">
                Glycomics™ · metabolic wellness
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className="font-bold text-white mb-4 leading-[0.95] tracking-tight"
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                fontFamily: "var(--font-geist-sans, sans-serif)",
              }}
            >
              Priyanshu
              <br />
              Chauhan
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="text-white/75 leading-relaxed mb-8"
              style={{
                fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                maxWidth: "520px",
              }}
            >
              A healthcare founder building evidence-driven wellness
              products that earn trust the slow way: by measuring them.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <a href="#beyond-bound" className="btn-hero-primary">
                Explore the work
              </a>
              <a href="#contact" className="btn-hero-outline">
                Connect
              </a>
            </motion.div>

            {/* Credential chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap gap-2"
            >
              {credentials.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.95 + i * 0.08,
                    duration: 0.4,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                  <span style={{ color: "rgba(255,255,255,0.45)" }}>·</span>
                  <span style={{ color: "rgba(255,255,255,0.55)" }}>{c.sub}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}