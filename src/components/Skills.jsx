import React from "react";
import { motion } from "framer-motion";
import { Code2, Users } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";

const chipVariants = {
  hidden: { opacity: 0, y: 10 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.35, ease: "easeOut" },
  }),
};

function SkillCard({ title, icon, skills, accent, accentSoft, active }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-6 bg-card transition-colors duration-300"
      style={{ border: active ? `2px solid ${accent}` : "1px solid var(--color-line)" }}
    >
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="font-display font-semibold text-lg">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((s, i) => (
          <motion.span
            key={s}
            custom={i}
            variants={chipVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ y: -2 }}
            className="font-mono text-[11px] px-3 py-1.5 rounded-full"
            style={{ background: accentSoft, color: accent }}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { mode } = useMode();
  const { isDark } = useTheme();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  const devSoft = isDark ? "rgba(58,120,245,0.16)" : "#E7EDFC";
  const mentorSoft = isDark ? "rgba(224,148,63,0.16)" : "#FBEFDE";

  return (
    <section id="skills" className="px-6 md:px-12 py-14 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs text-inkSoft">01</span>
        <h2 className="font-display font-semibold text-2xl">{t.skills.sectionTitle}</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <SkillCard
          title={t.skills.devTitle}
          icon={<Code2 size={18} style={{ color: "#2158D6" }} />}
          skills={c.skillsDev}
          accent="#2158D6"
          accentSoft={devSoft}
          active={mode === "dev"}
        />
        <SkillCard
          title={t.skills.mentorTitle}
          icon={<Users size={18} style={{ color: "#C97A1F" }} />}
          skills={c.skillsMentor}
          accent="#C97A1F"
          accentSoft={mentorSoft}
          active={mode === "mentor"}
        />
      </div>
    </section>
  );
}
