import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Github, Linkedin } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { contactInfo, ui } from "../data/content";

export default function Contact() {
  const { theme } = useMode();
  const { lang } = useLanguage();
  const t = ui[lang];
  const [copied, setCopied] = useState(false);
  const [g1, g2] = theme.gradient;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <section id="contact" className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[36px] md:rounded-[44px] px-6 py-14 md:py-20 text-center text-white transition-[background] duration-700"
        style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
      >
        <div
          className="absolute -top-24 -start-24 w-80 h-80 rounded-full blur-3xl opacity-40"
          style={{ background: "#fff" }}
          aria-hidden="true"
        />
        <h2 className="relative font-display font-bold tracking-tight text-3xl md:text-6xl leading-[1.1] mb-4">
          {t.contact.heading}
        </h2>
        <p className="relative text-base md:text-lg opacity-90 mb-10 max-w-xl mx-auto">{t.contact.subtext}</p>

        <div className="relative flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleCopy}
            className="btn-pill bg-white shadow-xl"
            style={{ color: theme.accent }}
          >
            {copied ? <Check size={16} /> : <Mail size={16} />}
            <span dir="ltr">{copied ? t.contact.copied : contactInfo.email}</span>
            {!copied && <Copy size={14} className="opacity-60" />}
          </button>
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="btn-pill bg-white/20 text-white backdrop-blur-md border border-white/30"
          >
            <Github size={16} /> {t.contact.github}
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-pill bg-white/20 text-white backdrop-blur-md border border-white/30"
          >
            <Linkedin size={16} /> {t.contact.linkedin}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
