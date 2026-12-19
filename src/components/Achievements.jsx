import React from "react";
import { motion } from "framer-motion";
import { Trophy, Landmark, Rocket, TrendingUp, Sparkles, Award } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";
import award from "../assets/award2.jpeg";

const ICONS = { trophy: Trophy, landmark: Landmark, rocket: Rocket, trend: TrendingUp, award: Award };

function AchievementCard({ a, index, recognitionTag }) {
  const Icon = ICONS[a.icon] || Trophy;

  if (a.featured) {
    return (
      <SpotlightCard
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-2 lg:col-span-3 !rounded-[36px]"
        style={{
          background: "linear-gradient(135deg, var(--color-gold-soft) 0%, var(--color-card) 60%)",
          "--spot": "rgba(255,179,0,0.14)",
        }}
      >
        <div className="p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
          <motion.img
            whileHover={{ rotate: -1.5, scale: 1.03 }}
            src={award}
            alt="Top 10 Engineer Award — Nass Academy"
            className="w-full max-w-[16rem] md:w-60 aspect-[4/4.4] object-cover rounded-3xl shadow-2xl"
          />
          <div className="flex-1 text-center md:text-start">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 text-gold">
              <Sparkles size={15} />
              <span className="text-[12px] font-semibold uppercase tracking-wide">
                {a.date} · {recognitionTag}
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl md:text-4xl tracking-tight mb-2">{a.title}</h3>
            <p className="font-semibold mb-4 text-gold">{a.org}</p>
            <p className="text-[15px] md:text-base leading-relaxed text-inkSoft max-w-xl">{a.desc}</p>
          </div>
        </div>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="p-6 md:p-7 flex flex-col"
      style={{ "--spot": "rgba(255,179,0,0.14)" }}
    >
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 bg-goldSoft text-gold">
        <Icon size={22} />
      </div>
      <span className="text-[12px] font-semibold text-inkSoft mb-1">{a.date}</span>
      <h3 className="font-display font-semibold text-lg tracking-tight mb-1">{a.title}</h3>
      <p className="text-[13px] font-semibold mb-3 text-gold">{a.org}</p>
      <p className="text-[14px] leading-relaxed text-inkSoft">{a.desc}</p>
    </SpotlightCard>
  );
}

export default function Achievements() {
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <section id="achievements" className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
      <SectionHeader eyebrow={t.nav.achievements}>
        {t.achievements.sectionTitlePrefix}
        <span className="gradient-text">{t.achievements.sectionTitleHighlight}</span>
      </SectionHeader>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {c.achievements.map((a, i) => (
          <AchievementCard key={a.title} a={a} index={i} recognitionTag={t.achievements.recognitionTag} />
        ))}
      </div>
    </section>
  );
}
