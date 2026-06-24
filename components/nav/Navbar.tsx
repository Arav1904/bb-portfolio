"use client";

import { useEffect, useState, useCallback } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#journey",    label: "Journey" },
  { href: "#focus",      label: "Focus" },
  { href: "#beyond-bound", label: "Beyond Bound" },
  { href: "#insights",   label: "Insights" },
  { href: "#contact",    label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted]       = useState(false);
  const { theme, setTheme }         = useTheme();

  useEffect(() => setMounted(true), []);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile nav on route change
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const toggleTheme = () =>
    setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      <header
        className={`navbar-floating ${
          scrolled ? "navbar-scrolled" : "navbar-transparent"
        }`}
        role="banner"
      >
        <div className="section-container">
          <nav
            className="flex items-center justify-between"
            style={{ height: "clamp(3.5rem, 7vh, 4.5rem)" }}
            aria-label="Primary navigation"
          >
            {/* Logo */}
            <a
              href="#top"
              className="flex items-center gap-2.5 group"
              aria-label="Priyanshu Chauhan — go to top"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm transition-transform group-hover:scale-110"
                style={{ background: "linear-gradient(135deg, #0E5C57, #2FA37C)" }}
              >
                PC
              </div>
              <span
                className="font-semibold text-sm hidden sm:block"
                style={{
                  color: scrolled ? "var(--text-primary)" : "#FFFFFF",
                  transition: "color 350ms",
                }}
              >
                Priyanshu Chauhan
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 hover:bg-white/10 hover:text-white"
                    style={{
                      color: scrolled
                        ? "var(--text-secondary)"
                        : "rgba(255,255,255,0.75)",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  className="p-2 rounded-full transition-all duration-200 hover:bg-white/10"
                  style={{
                    color: scrolled ? "var(--text-secondary)" : "rgba(255,255,255,0.7)",
                  }}
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}

              {/* CTA */}
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:opacity-90"
                style={{
                  background: scrolled
                    ? "var(--petrol)"
                    : "rgba(255,255,255,0.15)",
                  border: "1px solid",
                  borderColor: scrolled
                    ? "transparent"
                    : "rgba(255,255,255,0.3)",
                  color: "#FFFFFF",
                  backdropFilter: "blur(8px)",
                }}
              >
                Let's talk
              </a>

              {/* Mobile toggle */}
              <button
                className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                aria-expanded={mobileOpen}
                style={{
                  color: scrolled ? "var(--text-primary)" : "#FFFFFF",
                }}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden"
            style={{ paddingTop: "4rem" }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <div className="relative z-10 section-container pt-6 pb-8">
              <ul className="flex flex-col gap-1" role="list">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-lg font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-hero-primary w-full justify-center"
                >
                  Let's talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}