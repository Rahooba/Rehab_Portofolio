import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";

function TimelineItem({ e, index, isAr }) {
  const color = e.mode === "dev" ? "#2158D6" : "#C97A1F";
  const Chevron = isAr ? ChevronLeft : ChevronRight;
  return (
    <motion.div
      initial={{ opacity: 0, x: isAr ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative mb-10 last:mb-0"
    >
      <span
        className="absolute top-1 w-4 h-4 rounded-full"
        style={{
          background: color,
          border: "3px solid var(--color-paper)",
          [isAr ? "right" : "left"]: "-31px",
        }}
      />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
        <h3 className="font-display font-semibold text-lg">{e.role}</h3>
        <span className="font-mono text-xs text-inkSoft">{e.date}</span>
      </div>
      <p className="text-sm mb-3" style={{ color }}>{e.org}</p>
      <ul className="space-y-1.5">
        {e.points.map((p, j) => (
          <li key={j} className="text-sm flex gap-2 text-inkSoft">
            <Chevron size={14} className="mt-0.5 flex-shrink-0 text-line" />
            {p}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const { lang, isAr } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <section id="experience" className="px-6 md:px-12 py-14 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs text-inkSoft">02</span>
        <h2 className="font-display font-semibold text-2xl">{t.experience.sectionTitle}</h2>
      </div>
      <div ref={ref} className={`relative ${isAr ? "pr-6" : "pl-6"}`}>
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-line"
          style={{ [isAr ? "right" : "left"]: 0 }}
        />
        <motion.div
          className="absolute top-0 w-[2px] origin-top"
          style={{
            scaleY: scrollYProgress,
            background: "#2158D6",
            height: "100%",
            [isAr ? "right" : "left"]: 0,
          }}
        />
        {c.experience.map((e, i) => (
          <TimelineItem key={i} e={e} index={i} isAr={isAr} />
        ))}
      </div>
    </section>
  );
}
