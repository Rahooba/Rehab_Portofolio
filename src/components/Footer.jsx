import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { contactInfo, ui } from "../data/content";

export default function Footer() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <footer className="px-6 md:px-12 py-10" style={{ borderTop: "1px solid var(--color-line)" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-inkSoft">
          © {new Date().getFullYear()} {contactInfo.name} — {t.footer.builtWith}
        </p>
        <div className="flex gap-4 text-inkSoft">
          <a href={`mailto:${contactInfo.email}`} aria-label={t.footer.emailAria} className="hover:text-ink transition-colors">
            <Mail size={16} />
          </a>
          <a href={contactInfo.github} target="_blank" rel="noreferrer" aria-label={t.footer.githubAria} className="hover:text-ink transition-colors">
            <Github size={16} />
          </a>
          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.footer.linkedinAria} className="hover:text-ink transition-colors">
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
