import React from "react";
import { GraduationCap, Award } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  const { theme } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  const common = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    className: "p-7 md:p-8",
  };

  return (
    <section className="px-5 sm:px-8 py-10 md:py-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-5">
      <SpotlightCard {...common} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: theme.accentSoft, color: theme.accent }}>
            <GraduationCap size={21} />
          </span>
          <h3 className="font-display font-semibold text-2xl tracking-tight">{t.education.title}</h3>
        </div>
        <p className="font-semibold text-[15px] mb-1">{c.education.degree}</p>
        <p className="text-sm mb-3 text-inkSoft">{c.education.school} · {c.education.date}</p>
        <p className="text-[13px] text-inkSoft">{c.education.notes}</p>
      </SpotlightCard>

      <SpotlightCard {...common} transition={{ duration: 0.5, delay: 0.1 }}>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: theme.accentSoft, color: theme.accent }}>
            <Award size={21} />
          </span>
          <h3 className="font-display font-semibold text-2xl tracking-tight">{t.education.certTitle}</h3>
        </div>
        <ul className="space-y-2.5 text-[14.5px] text-inkSoft">
          {c.certifications.map((cert) => (
            <li key={cert} className="flex gap-3">
              <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: theme.accent }} />
              {cert}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </section>
  );
}
