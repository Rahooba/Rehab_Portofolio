import React, { useRef, useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import SectionHeader from "./SectionHeader";

function TimelineItem({ e, open, onToggle, accent, accentSoft }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* dot on the rail */}
      <span
        className="absolute top-7 w-3.5 h-3.5 rounded-full -start-[2.05rem] md:-start-[2.7rem]"
        style={{ background: accent, boxShadow: "0 0 0 4px var(--color-paper)" }}
      />
      <div className="apple-card overflow-hidden" style={{ borderColor: open ? accent : undefined }}>
        <button
          onClick={onToggle}
          aria-expanded={open}
          className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-start"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
              <h3 className="font-display font-semibold text-lg md:text-xl tracking-tight">{e.role}</h3>
              <span
                className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ background: accentSoft, color: accent }}
              >
                {e.date}
              </span>
            </div>
            <p className="text-sm text-inkSoft">{e.org}</p>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 w-8 h-8 rounded-full bg-paperAlt flex items-center justify-center text-inkSoft"
          >
            <ChevronDown size={17} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden px-5 md:px-6"
            >
              <div className="pb-6 pt-1 space-y-2.5 border-t border-line pt-5">
                {e.points.map((p, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + j * 0.05 }}
                    className="flex gap-3 text-[14.5px] leading-relaxed text-inkSoft"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: accent }} />
                    {p}
                  </motion.li>
                ))}
              </div>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const { theme, accentFor } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  const [filter, setFilter] = useState("all");
  const [openIdx, setOpenIdx] = useState(0);

  const FILTERS = [
    { key: "all", label: t.experience.filterAll },
    { key: "dev", label: t.experience.filterDev },
    { key: "mentor", label: t.experience.filterMentor },
  ];
  const items = c.experience.map((e, i) => ({ ...e, i })).filter((e) => filter === "all" || e.mode === filter);

  return (
    <section id="experience" className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <SectionHeader eyebrow={t.nav.experience}>{t.experience.sectionTitle}</SectionHeader>

        {/* segmented filter */}
        <div className="flex self-center md:self-auto mb-10 md:mb-14 p-[3px] rounded-full bg-paperAlt" dir="ltr">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="relative px-4 h-8 rounded-full text-[13px] font-semibold"
              style={{ color: filter === f.key ? "var(--color-ink)" : "var(--color-ink-soft)" }}
            >
              {filter === f.key && (
                <motion.span
                  layoutId="exp-filter"
                  className="absolute inset-0 rounded-full bg-card shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="relative ps-8 md:ps-11">
        <div className="absolute top-0 bottom-0 start-[0.35rem] md:start-[0.4rem] w-[2px] bg-line rounded-full" />
        <motion.div
          className="absolute top-0 start-[0.35rem] md:start-[0.4rem] w-[2px] origin-top rounded-full"
          style={{ scaleY: scrollYProgress, height: "100%", background: theme.accent }}
        />
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((e) => {
              const a = accentFor(e.mode);
              return (
                <TimelineItem
                  key={e.role + e.i}
                  e={e}
                  open={openIdx === e.i}
                  onToggle={() => setOpenIdx(openIdx === e.i ? -1 : e.i)}
                  accent={a.accent}
                  accentSoft={a.accentSoft}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
