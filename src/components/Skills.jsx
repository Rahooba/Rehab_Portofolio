import React from "react";
import { motion } from "framer-motion";
import { Code2, Users } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

function SkillCard({ title, Icon, skills, accent, accentSoft, active, onSelect }) {
  return (
    <SpotlightCard
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={onSelect}
      className="p-7 md:p-8 cursor-pointer"
      style={{
        borderColor: active ? accent : undefined,
        boxShadow: active ? `0 0 0 1px ${accent}, var(--shadow-card)` : undefined,
        opacity: active ? 1 : 0.92,
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <span
          className="w-11 h-11 rounded-2xl flex items-center justify-center"
          style={{ background: accentSoft, color: accent }}
        >
          <Icon size={21} />
        </span>
        <h3 className="font-display font-semibold text-2xl tracking-tight">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {skills.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: i * 0.035, type: "spring", stiffness: 380, damping: 26 }}
            whileHover={{ scale: 1.08, y: -2 }}
            className="text-[13px] font-medium px-3.5 py-2 rounded-full cursor-default"
            style={{ background: accentSoft, color: accent }}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </SpotlightCard>
  );
}

export default function Skills() {
  const { mode, setMode, accentFor } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];
  const dev = accentFor("dev");
  const mentor = accentFor("mentor");

  return (
    <section id="skills" className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
      <SectionHeader eyebrow={t.nav.skills}>{t.skills.sectionTitle}</SectionHeader>
      <div className="grid md:grid-cols-2 gap-5">
        <SkillCard
          title={t.skills.devTitle}
          Icon={Code2}
          skills={c.skillsDev}
          accent={dev.accent}
          accentSoft={dev.accentSoft}
          active={mode === "dev"}
          onSelect={() => setMode("dev")}
        />
        <SkillCard
          title={t.skills.mentorTitle}
          Icon={Users}
          skills={c.skillsMentor}
          accent={mentor.accent}
          accentSoft={mentor.accentSoft}
          active={mode === "mentor"}
          onSelect={() => setMode("mentor")}
        />
      </div>
    </section>
  );
}
