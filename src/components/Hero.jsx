import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
  animate,
} from "framer-motion";
import { Github, Mail, MapPin, Code2, Users, ArrowUpRight } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { useLanguage } from "../context/LanguageContext";
import { content, contactInfo, ui } from "../data/content";
import portrait from "../assets/portrait.jpg";

/* ───── topographic contour lines (like the reference design) ───── */
function TopoLines() {
  const paths = useMemo(() => {
    const out = [];
    for (let i = 1; i <= 11; i++) {
      const base = 40 + i * 32;
      const pts = [];
      for (let k = 0; k <= 72; k++) {
        const a = (k / 72) * Math.PI * 2;
        const r = base * (1 + 0.07 * Math.sin(3 * a + i * 0.35) + 0.04 * Math.sin(5 * a - i * 0.2));
        pts.push(`${(400 + r * Math.cos(a)).toFixed(1)},${(400 + r * 0.82 * Math.sin(a)).toFixed(1)}`);
      }
      out.push(`M${pts.join(" L")}Z`);
    }
    return out;
  }, []);

  return (
    <svg
      viewBox="0 0 800 800"
      className="absolute -z-10 w-[900px] max-w-none top-[-120px] end-[-260px] opacity-70"
      style={{
        WebkitMaskImage: "radial-gradient(circle at center, #000 25%, transparent 70%)",
        maskImage: "radial-gradient(circle at center, #000 25%, transparent 70%)",
      }}
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="var(--color-line)" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

/* ───── number that counts up when it scrolls into view ───── */
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  const match = value.match(/\d+/);

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(0, parseInt(match[0], 10), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return <span ref={ref}>{match ? value.replace(/\d+/, String(inView ? n : 0)) : value}</span>;
}

/* ───── floating glass card that also works as a mode switch ───── */
function FloatCard({ Icon, title, desc, active, accent, accentSoft, onClick, className, style, floatDelay }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={style}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      aria-pressed={active}
      className={`absolute text-start ${className}`}
    >
      <div
        className="glass rounded-[28px]  p-4 sm:p-5 w-[11.5rem] sm:w-60 animate-floatY transition-shadow duration-300"
        style={{
          animationDelay: floatDelay,
          boxShadow: active
            ? `0 0 0 2px ${accent}, 0 20px 50px rgba(0,0,0,0.16)`
            : "0 16px 40px rgba(0,0,0,0.12)",
        }}
      >
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3 transition-colors duration-300"
          style={{ background: active ? accent : accentSoft, color: active ? "#fff" : accent }}
        >
          <Icon size={19} />
        </div>
        <p className="font-display font-semibold text-[15px] sm:text-base leading-tight">{title}</p>
        <p className="hidden sm:block text-[12.5px] leading-snug text-inkSoft mt-1.5">{desc}</p>
      </div>
    </motion.button>
  );
}

export default function Hero() {
  const { mode, setMode, theme, accentFor } = useMode();
  const { lang, isAr } = useLanguage();
  const c = content[lang];
  const t = ui[lang];

  // mouse parallax for the visual
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 18 });
  const sy = useSpring(my, { stiffness: 110, damping: 18 });
  const rotY = useTransform(sx, (v) => v * 9);
  const rotX = useTransform(sy, (v) => v * -9);
  const cardAX = useTransform(sx, (v) => v * 34);
  const cardAY = useTransform(sy, (v) => v * 22);
  const cardBX = useTransform(sx, (v) => v * -30);
  const cardBY = useTransform(sy, (v) => v * -20);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const dev = accentFor("dev");
  const mentor = accentFor("mentor");
  const [g1, g2] = theme.gradient;

  return (
    <header id="top" className="relative px-5 sm:px-8 pt-28 md:pt-36 pb-16 max-w-6xl mx-auto">
      <div className="relative grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-6 items-center">
        <TopoLines />

        {/* ── text ── */}
        <div className="relative text-center lg:text-start">
          <AnimatePresence mode="wait">
            <motion.span
              key={mode + lang + "-tag"}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="inline-block text-[13px] font-semibold px-3.5 py-1.5 rounded-full mb-6"
              style={{ background: theme.accentSoft, color: theme.accent }}
            >
              {mode === "dev" ? t.hero.roleLabelDev : t.hero.roleLabelMentor}
            </motion.span>
          </AnimatePresence>

          <h1
            className={`font-display font-bold tracking-tight mb-6 text-[2.6rem] sm:text-6xl xl:text-7xl ${
              isAr ? "leading-[1.3]" : "leading-[1.04]"
            } min-h-[8.4rem] sm:min-h-[11.5rem] xl:min-h-[13.5rem]`}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={mode + lang + "-headline"}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {c.headlines[mode][0]}
                <br />
                <span
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${g1}, ${g2})`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {c.headlines[mode][1]}
                </span>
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
              className="text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 text-inkSoft"
            >
              {c.subcopy[mode]}
            </motion.p>
          </AnimatePresence>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
            <a
              href={`mailto:${contactInfo.email}`}
              className="btn-pill text-white shadow-lg"
              style={{ background: theme.accent, boxShadow: `0 10px 28px ${theme.accentSoft}` }}
            >
              <Mail size={16} /> {t.hero.getInTouch}
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="btn-pill bg-card text-ink border border-line"
            >
              <Github size={16} /> {t.hero.viewGithub} <ArrowUpRight size={15} className="opacity-60" />
            </a>
          </div>
        </div>

        {/* ── interactive visual ── */}
        <div
          className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] aspect-[4/5] sm:aspect-[1/1.05]"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ perspective: 1000 }}
        >
          <div
            className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-40 transition-colors duration-700"
            style={{ background: `radial-gradient(circle, ${theme.accent}, transparent 65%)` }}
          />

          <div className="absolute inset-0 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            className="relative h-full w-[72%] sm:w-[66%]"
          >
            <div
              className="w-full h-full rounded-[40px] overflow-hidden bg-card"
              style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.22)", border: "1px solid var(--color-line)" }}
            >
              <img
                src={portrait}
                alt="Rehab Ashraf"
                className="w-full h-full object-cover"
                draggable="false"
              />
            </div>
            <div className="absolute bottom-4 inset-x-0 flex justify-center">
              <span className="glass rounded-full px-3.5 py-1.5 text-[12px] font-semibold flex items-center gap-1.5">
                <MapPin size={12} style={{ color: theme.accent }} /> {c.contact.location}
              </span>
            </div>
          </motion.div>
          </div>

          <FloatCard
            Icon={Code2}
            title={t.hero.cards.devTitle}
            desc={t.hero.cards.devDesc}
            active={mode === "dev"}
            accent={dev.accent}
            accentSoft={dev.accentSoft}
            onClick={() => setMode("dev")}
            className="top-[8%] start-0 sm:-top-[7%]"
            style={{ x: cardAX, y: cardAY }}
            floatDelay="0s"
          />
          <FloatCard
            Icon={Users}
            title={t.hero.cards.mentorTitle}
            desc={t.hero.cards.mentorDesc}
            active={mode === "mentor"}
            accent={mentor.accent}
            accentSoft={mentor.accentSoft}
            onClick={() => setMode("mentor")}
            className="bottom-[5%] end-0"
            style={{ x: cardBX, y: cardBY }}
            floatDelay="1.6s"
          />
        </div>
      </div>

      {/* ── stats ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-14 md:mt-20"
      >
        {c.stats.map((s) => (
          <motion.div
            key={s.label}
            whileHover={{ y: -4 }}
            className="apple-card px-4 py-6 text-center"
          >
            <p className="font-display font-bold text-3xl md:text-4xl tracking-tight" style={{ color: theme.accent }}>
              <CountUp value={s.value} />
            </p>
            <p className="text-[12px] md:text-[13px] mt-2 text-inkSoft leading-snug">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </header>
  );
}
