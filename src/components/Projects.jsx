import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const TECH_FILTERS = ["Next.js", "React", "Laravel", "Django", "PHP", ".NET"];
const isLiveProject = (p) => p.status?.toLowerCase().includes("live") || p.status?.includes("منشور");

export default function Projects() {
  const { accentFor } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];
  const [filter, setFilter] = useState("all");

  const filters = useMemo(() => {
    const matches = (p, key) =>
      key === "all" ? true : key === "live" ? isLiveProject(p) : p.stack.toLowerCase().includes(key.toLowerCase());
    const defs = [
      { key: "all", label: t.projects.filterAll },
      { key: "live", label: t.projects.filterLive },
      ...TECH_FILTERS.map((k) => ({ key: k, label: k })),
    ];
    return defs
      .map((f) => ({ ...f, count: c.projects.filter((p) => matches(p, f.key)).length, matches }))
      .filter((f) => f.count > 0);
  }, [c, t]);

  const current = filters.find((f) => f.key === filter) || filters[0];
  const visible = c.projects.filter((p) => current.matches(p, current.key));

  return (
    <section id="projects" className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
      <SectionHeader eyebrow={t.nav.projects}>{t.projects.sectionTitle}</SectionHeader>

      {/* filter pills */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center md:justify-start">
        {filters.map((f) => {
          const on = current.key === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="relative px-4 h-9 rounded-full text-[13px] font-semibold border border-line transition-colors"
              style={{ color: on ? "#fff" : "var(--color-ink)", background: on ? "transparent" : "var(--color-card)" }}
            >
              {on && (
                <motion.span
                  layoutId="proj-filter"
                  className="absolute inset-0 rounded-full"
                  style={{ background: "var(--color-ink)" }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative" style={{ color: on ? "var(--color-paper)" : undefined }}>
                {f.label} <span className="opacity-50 ms-0.5">{f.count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => {
            const { accent, accentSoft } = accentFor(p.mode);
            const live = isLiveProject(p);
            const Tag = p.link ? "a" : "div";
            const linkProps = p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : {};
            return (
              <SpotlightCard
                key={p.title}
                as={Tag}
                {...linkProps}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="p-6 flex flex-col group"
                style={{
                  "--spot": accentSoft,
                  background: p.featured
                    ? `linear-gradient(165deg, ${accentSoft} 0%, var(--color-card) 42%)`
                    : undefined,
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    className="text-[12px] font-semibold px-3 py-1 rounded-full"
                    style={{ background: accentSoft, color: accent }}
                  >
                    {p.stack}
                  </span>
                  {p.link && (
                    <span className="w-8 h-8 rounded-full bg-paperAlt flex items-center justify-center text-inkSoft flex-shrink-0 transition-all duration-300 group-hover:text-ink group-hover:scale-110">
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-lg tracking-tight mb-2">{p.title}</h3>
                <p className="text-[14px] leading-relaxed text-inkSoft mb-4 flex-1">{p.desc}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {p.status && (
                    <span
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: live ? "rgba(52,199,89,0.15)" : "var(--color-paper-alt)",
                        color: live ? "#248A3D" : "var(--color-ink-soft)",
                      }}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${live ? "animate-pulse" : ""}`}
                        style={{ background: live ? "#34C759" : "#8E8E93" }}
                      />
                      {p.status}
                    </span>
                  )}
                  {p.featured && (
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold px-3 py-1 rounded-full bg-goldSoft text-gold">
                      <Sparkles size={11} /> {t.projects.featured}
                    </span>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
