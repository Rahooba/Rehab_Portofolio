import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Code2, Users, Menu, X, Sun, Moon, Languages } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { ui } from "../data/content";

const SECTION_IDS = ["skills", "experience", "achievements", "projects", "contact"];

export default function Navbar() {
  const { mode, setMode, theme } = useMode();
  const { isDark, toggleColorScheme } = useTheme();
  const { lang, toggleLang, isAr } = useLanguage();
  const t = ui[lang];

  const LINKS = [
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    { id: "achievements", label: t.nav.achievements },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  // scroll-spy: highlight the link of the section currently on screen
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  const iconBtn =
    "flex items-center justify-center w-9 h-9 rounded-full text-ink hover:bg-paperAlt transition-colors flex-shrink-0";

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav className="pointer-events-auto glass rounded-[26px] max-w-5xl mx-auto relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between h-[52px] ps-4 pe-2">
          <a href="#top" className="font-display font-semibold text-[15px] tracking-tight text-ink flex-shrink-0">
            <span className="hidden sm:inline">Rehab<span style={{ color: theme.accent }}>.</span>Ashraf</span>
            <span className="sm:hidden">R<span style={{ color: theme.accent }}>.</span>A</span>
          </a>

          {/* desktop links with sliding highlight */}
          <div className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors"
                style={{ color: active === l.id ? "var(--color-ink)" : "var(--color-ink-soft)" }}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-paperAlt"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5" dir="ltr">
            {/* Developer / Mentor — Apple segmented control */}
            <div
              role="tablist"
              aria-label={t.modeToggle.aria}
              className="relative flex items-center p-[3px] rounded-full bg-paperAlt"
            >
              {[
                { key: "dev", Icon: Code2, label: t.modeToggle.devLabel },
                { key: "mentor", Icon: Users, label: t.modeToggle.mentorLabel },
              ].map(({ key, Icon, label }) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={mode === key}
                  onClick={() => setMode(key)}
                  className="relative flex items-center gap-1.5 h-[30px] px-2.5 sm:px-3 rounded-full text-[12px] font-semibold"
                  style={{ color: mode === key ? "var(--color-ink)" : "var(--color-ink-soft)" }}
                >
                  {mode === key && (
                    <motion.span
                      layoutId="mode-pill"
                      className="absolute inset-0 rounded-full bg-card shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon size={14} className="relative" style={{ color: mode === key ? theme.accent : undefined }} />
                  <span className="relative hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>

            <button onClick={toggleColorScheme} className={iconBtn} aria-label={t.themeToggle.aria}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "moon" : "sun"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.22 }}
                  className="flex"
                >
                  {isDark ? <Moon size={16} /> : <Sun size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-2.5 h-9 rounded-full text-ink hover:bg-paperAlt transition-colors text-[12px] font-semibold flex-shrink-0"
              aria-label={t.langToggle.aria}
            >
              <Languages size={15} />
              {isAr ? "EN" : "AR"}
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              className={`${iconBtn} md:hidden`}
              aria-label={t.menuAria}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col px-4 pb-3">
                {LINKS.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-[15px] font-medium text-ink border-t border-line"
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
          className="absolute bottom-0 inset-x-0 h-[2px] origin-left"
          style={{ scaleX, background: theme.accent }}
        />
      </nav>
    </header>
  );
}
