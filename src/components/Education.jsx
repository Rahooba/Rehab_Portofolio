import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, ui } from "../data/content";

export default function Education() {
  const { theme } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <section className="px-6 md:px-12 py-14 max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl p-6 bg-card"
        style={{ border: "1px solid var(--color-line)" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap size={18} style={{ color: theme.accent }} />
          <h3 className="font-display font-semibold text-lg">{t.education.title}</h3>
        </div>
        <p className="font-medium text-sm">{c.education.degree}</p>
        <p className="text-sm mb-2 text-inkSoft">{c.education.school} · {c.education.date}</p>
        <p className="text-xs text-inkSoft">{c.education.notes}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="rounded-2xl p-6 bg-card"
        style={{ border: "1px solid var(--color-line)" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Award size={18} style={{ color: theme.accent }} />
          <h3 className="font-display font-semibold text-lg">{t.education.certTitle}</h3>
        </div>
        <ul className="space-y-1.5 text-sm text-inkSoft">
          {c.certifications.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
