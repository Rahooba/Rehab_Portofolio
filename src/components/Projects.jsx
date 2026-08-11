import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";

export default function Projects() {
  const { isDark } = useTheme();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <section id="projects" className="px-6 md:px-12 py-14 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs text-inkSoft">04</span>
        <h2 className="font-display font-semibold text-2xl">{t.projects.sectionTitle}</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {c.projects.map((p, i) => {
          const accent = p.mode === "dev" ? "#2158D6" : "#C97A1F";
          const accentSoft = p.mode === "dev"
            ? (isDark ? "rgba(58,120,245,0.16)" : "#E7EDFC")
            : (isDark ? "rgba(224,148,63,0.16)" : "#FBEFDE");
          const isLive = p.status?.toLowerCase().includes("live") || p.status?.includes("منشور");
          return (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6, rotate: -0.3, boxShadow: "0 20px 40px rgba(20,23,31,0.14)" }}
              className={`relative rounded-2xl p-5 flex flex-col bg-card ${
                p.featured ? "sm:col-span-2 lg:col-span-1 ring-1 ring-offset-0" : ""
              }`}
              style={{
                border: p.featured ? `1.5px solid ${accent}` : "1px solid var(--color-line)",
                background: p.featured
                  ? `linear-gradient(160deg, ${accentSoft} 0%, var(--color-card) 45%)`
                  : "var(--color-card)",
              }}
            >
              {p.featured && (
                <span
                  className="absolute -top-2.5 end-4 flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9px] text-white"
                  style={{ background: accent }}
                >
                  <Sparkles size={10} /> FEATURED
                </span>
              )}
              <div className="flex items-start justify-between mb-3 gap-2">
                <span
                  className="font-mono text-[10px] px-2 py-1 rounded-full"
                  style={{ background: accentSoft, color: accent }}
                >
                  {p.stack}
                </span>
                <ExternalLink size={14} className="text-inkSoft flex-shrink-0 mt-1" />
              </div>
              <h3 className="font-display font-semibold text-base mb-2">{p.title}</h3>
              <p className="text-sm leading-relaxed text-inkSoft mb-3 flex-1">{p.desc}</p>
              {p.status && (
                <span
                  className="inline-flex items-center gap-1.5 self-start font-mono text-[10px] px-2.5 py-1 rounded-full"
                  style={{
                    background: isLive ? "rgba(30,138,76,0.14)" : "var(--color-paper-alt)",
                    color: isLive ? "#1E8A4C" : "var(--color-ink-soft)",
                  }}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isLive ? "animate-pulse" : ""}`}
                    style={{ background: isLive ? "#1E8A4C" : "#8890A3" }}
                  />
                  {p.status}
                </span>
              )}
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
