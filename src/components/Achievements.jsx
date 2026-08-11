import React from "react";
import { motion } from "framer-motion";
import { Trophy, Landmark, Rocket, TrendingUp, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import award from "../assets/award2.jpeg";

const ICONS = {
  trophy: Trophy,
  landmark: Landmark,
  rocket: Rocket,
  trend: TrendingUp,
};

function AchievementCard({ a, index, recognitionTag }) {
  const Icon = ICONS[a.icon] || Trophy;

  if (a.featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="gold-ring relative sm:col-span-2 lg:col-span-2 rounded-2xl overflow-hidden bg-card"
        style={{ boxShadow: "0 20px 50px rgba(184,134,11,0.18)" }}
      >
        <div
          className="absolute inset-0 opacity-90 dark:opacity-30"
          style={{ background: "linear-gradient(135deg, var(--color-gold-soft) 0%, var(--color-card) 55%)" }}
        />
        <div className="relative p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <img src={award} alt="Top 10 Engineer Award — Nass Academy"
                className="w-full sm:w-40 h-45 object-cover rounded-xl" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} style={{ color: "#B8860B" }} />
              <span className="font-mono text-[11px] tracking-wide" style={{ color: "#B8860B" }}>
                {a.date} · {recognitionTag}
              </span>
            </div>
            <h3 className="font-display font-semibold text-xl md:text-2xl mb-1">{a.title}</h3>
            <p className="text-sm font-medium mb-2" style={{ color: "#B8860B" }}>{a.org}</p>
            <p className="text-sm leading-relaxed text-inkSoft max-w-xl">{a.desc}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
      className="rounded-2xl p-6 bg-card flex flex-col"
      style={{ border: "1px solid var(--color-line)" }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: "var(--color-gold-soft)" }}
      >
        <Icon size={19} style={{ color: "#B8860B" }} />
      </div>
      <span className="font-mono text-[10px] text-inkSoft mb-1">{a.date}</span>
      <h3 className="font-display font-semibold text-base mb-1">{a.title}</h3>
      <p className="text-xs font-medium mb-2" style={{ color: "#B8860B" }}>{a.org}</p>
      <p className="text-sm leading-relaxed text-inkSoft">{a.desc}</p>
    </motion.div>
  );
}

export default function Achievements() {
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <section id="achievements" className="px-6 md:px-12 py-14 max-w-6xl mx-auto relative">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs text-inkSoft">03</span>
        <h2 className="font-display font-semibold text-2xl">
          {t.achievements.sectionTitlePrefix}
          <span className="gradient-text bg-clip-text">{t.achievements.sectionTitleHighlight}</span>
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {c.achievements.map((a, i) => (
          <AchievementCard key={a.title} a={a} index={i} recognitionTag={t.achievements.recognitionTag} />
        ))}
      </div>
    </section>
  );
}
