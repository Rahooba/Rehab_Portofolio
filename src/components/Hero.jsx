import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, contactInfo, ui } from "../data/content";
import portrait from "../assets/portrait.jpg";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const { mode, theme } = useMode();
  const { lang } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  return (
    <header
      id="top"
      className="px-6 md:px-12 pt-12 md:pt-20 pb-16 grid md:grid-cols-[340px_1fr] gap-10 items-start max-w-6xl mx-auto"
    >
      {/* Badge card */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -1.5 }}
        whileHover={{ rotate: 0, y: -4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative rounded-2xl overflow-hidden mx-auto md:mx-0 bg-card"
        style={{
          border: "1px solid var(--color-line)",
          boxShadow: "var(--shadow-card)",
          width: "290px",
        }}
      >
        <div className="badge-hole" />
        <div
          className="pt-8 pb-5 px-5 flex flex-col items-center transition-colors duration-500"
          style={{ background: theme.accentSoft }}
        >
          <div
            className="w-36 h-36 rounded-xl overflow-hidden bg-card"
            style={{ border: "3px solid var(--color-card)", boxShadow: "0 6px 16px rgba(20,23,31,0.18)" }}
          >
            <img src={portrait} alt="Rehab Ashraf" className="w-full h-full object-cover" />
          </div>
          <p className="font-display font-semibold text-base mt-4 text-center">Rehab Ashraf</p>
          <AnimatePresence mode="wait">
            <motion.span
              key={mode + lang}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[10px] mt-1 px-2 py-1 rounded-full text-white"
              style={{ background: theme.accent }}
            >
              {mode === "dev" ? t.hero.accessDev : t.hero.accessMentor}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="perforation" style={{ background: "var(--color-card)" }} />
        <div className="px-5 py-4 space-y-2 bg-card">
          <div className="flex items-center gap-2 font-mono text-[11px] text-inkSoft">
            <MapPin size={12} /> {c.contact.location}
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-inkSoft" dir="ltr">
            <Mail size={12} /> {contactInfo.email}
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-inkSoft" dir="ltr">
            <Phone size={12} /> {contactInfo.phone}
          </div>
          <div className="flex gap-2 pt-2">
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-mono text-[11px] bg-paperAlt text-ink hover:bg-line transition-colors"
            >
              <Github size={13} /> GitHub
            </a>
            <a
              href={contactInfo.linkedin}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-mono text-[11px] bg-paperAlt text-ink hover:bg-line transition-colors"
            >
              <Linkedin size={13} /> LinkedIn
            </a>
          </div>
        </div>
      </motion.div>

      {/* Headline */}
      <motion.div variants={container} initial="hidden" animate="show" className="pt-2">
        <AnimatePresence mode="wait">
          <motion.span
            key={mode + lang + "-tag"}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="font-mono text-xs px-3 py-1 rounded-full inline-block mb-5"
            style={{ background: theme.accentSoft, color: theme.accent }}
          >
            {(mode === "dev" ? t.hero.roleLabelDev : t.hero.roleLabelMentor).toUpperCase()}
          </motion.span>
        </AnimatePresence>

        <h1 className="font-display font-semibold leading-[1.05] text-4xl md:text-5xl mb-6 min-h-[110px] md:min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={mode + lang + "-headline"}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="block"
            >
              {c.headlines[mode][0]}
              <br />
              {c.headlines[mode][1]}
            </motion.span>
          </AnimatePresence>
        </h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={mode + lang + "-sub"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-base md:text-lg leading-relaxed max-w-xl text-inkSoft"
          >
            {c.subcopy[mode]}
          </motion.p>
        </AnimatePresence>

        <motion.div variants={item} className="flex flex-wrap gap-3 mt-8">
          <a
            href={`mailto:${contactInfo.email}`}
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-white transition-transform hover:-translate-y-0.5"
            style={{ background: theme.accent }}
          >
            <Mail size={15} /> {t.hero.getInTouch}
          </a>
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm border border-line text-ink transition-transform hover:-translate-y-0.5"
          >
            <Github size={15} /> {t.hero.viewGithub}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mt-2"
      >
        {c.stats.map((s, i) => (
          <motion.div
            key={s.label}
            whileHover={{ y: -3 }}
            className="rounded-xl px-3 py-4 text-center bg-card"
            style={{ border: "1px solid var(--color-line)" }}
          >
            <p className="font-display font-semibold text-lg md:text-xl gradient-text bg-clip-text">
              {s.value}
            </p>
            <p className="font-mono text-[10px] mt-1 text-inkSoft leading-tight">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </header>
  );
}
