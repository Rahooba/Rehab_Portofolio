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
    <section id="contact" className="px-6 md:px-12 py-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        style={{ background: theme.accentSoft }}
      >
        <h2 className="font-display font-semibold text-2xl md:text-3xl mb-3">
          {t.contact.heading}
        </h2>
        <p className="text-sm md:text-base text-inkSoft mb-8 max-w-lg mx-auto">
          {t.contact.subtext}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-white transition-transform hover:-translate-y-0.5"
            style={{ background: theme.accent }}
          >
            {copied ? <Check size={15} /> : <Mail size={15} />}
            <span dir="ltr">{copied ? t.contact.copied : contactInfo.email}</span>
            {!copied && <Copy size={13} className="opacity-70" />}
          </button>
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm bg-card text-ink border border-line transition-transform hover:-translate-y-0.5"
          >
            <Github size={15} /> {t.contact.github}
          </a>
          <a
            href={contactInfo.linkedin}
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm bg-card text-ink border border-line transition-transform hover:-translate-y-0.5"
          >
            <Linkedin size={15} /> {t.contact.linkedin}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
