import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { contactInfo, ui } from "../data/content";

export default function Footer() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <footer className="px-5 sm:px-8 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[13px] text-inkSoft">
          © {new Date().getFullYear()} {contactInfo.name}
        </p>
        <div className="flex gap-2 text-inkSoft">
          {[
            { href: `mailto:${contactInfo.email}`, label: t.footer.emailAria, Icon: Mail },
            { href: contactInfo.github, label: t.footer.githubAria, Icon: Github },
            { href: contactInfo.linkedin, label: t.footer.linkedinAria, Icon: Linkedin },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-paperAlt hover:text-ink transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
