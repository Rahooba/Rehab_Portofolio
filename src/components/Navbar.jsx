import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Code2, Users, Menu, X, Sun, Moon, Languages } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { ui } from "../data/content";

export default function Navbar() {
  const { mode, toggleMode, theme } = useMode();
  const { isDark, toggleColorScheme } = useTheme();
  const { lang, toggleLang, isAr } = useLanguage();
  const t = ui[lang];
  const LINKS = [
    { href: "#skills", label: t.nav.skills },
    { href: "#experience", label: t.nav.experience },
    { href: "#achievements", label: t.nav.achievements },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="sticky top-0 z-50 transition-colors"
      style={{
        background: scrolled || menuOpen
          ? (isDark ? "rgba(10,12,17,0.85)" : "rgba(245,246,250,0.92)")
          : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(10px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid var(--color-line)" : "1px solid transparent",
      }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-4 max-w-6xl mx-auto">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight text-ink">
          Rehab<span style={{ color: theme.accent }}>.</span>Ashraf
        </a>

        <div className="hidden md:flex items-center gap-6">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-inkSoft hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3" dir="ltr">
          <span className="font-mono text-xs hidden lg:inline text-inkSoft">
            {isAr ? "الوضع" : "MODE"}: {mode === "dev" ? t.modeToggle.devLabel.toUpperCase() : t.modeToggle.mentorLabel.toUpperCase()}
          </span>

          {/* Dev / Mentor toggle */}
          <button
            onClick={toggleMode}
            className="relative flex items-center w-16 h-8 rounded-full px-1 flex-shrink-0"
            style={{ background: theme.accentSoft, border: `1px solid ${theme.accent}` }}
            aria-label={t.modeToggle.aria}
          >
            <motion.span
              className="flex items-center justify-center w-6 h-6 rounded-full text-white"
              style={{ background: theme.accent }}
              animate={{ x: mode === "dev" ? (isAr ? 32 : 0) : (isAr ? 0 : 32) }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
            >
              {mode === "dev" ? <Code2 size={13} /> : <Users size={13} />}
            </motion.span>
          </button>

          {/* Dark / light toggle */}
          <button
            onClick={toggleColorScheme}
            className="flex items-center justify-center w-9 h-9 rounded-lg text-ink border border-line hover:bg-paperAlt transition-colors flex-shrink-0"
            aria-label={t.themeToggle.aria}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "moon" : "sun"}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center"
              >
                {isDark ? <Moon size={15} /> : <Sun size={15} />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 h-9 rounded-lg text-ink border border-line hover:bg-paperAlt transition-colors font-mono text-[11px] flex-shrink-0"
            aria-label={t.langToggle.aria}
          >
            <Languages size={14} />
            {isAr ? "EN" : "AR"}
          </button>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-ink border border-line flex-shrink-0"
            aria-label={t.menuAria}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden"
          >
            <div className="flex flex-col px-6 pb-4 gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm text-inkSoft hover:text-ink transition-colors border-b border-line last:border-none"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* scroll progress */}
      <motion.div
        className="h-[2px] origin-left"
        style={{ scaleX, background: theme.accent }}
      />
    </nav>
  );
}
