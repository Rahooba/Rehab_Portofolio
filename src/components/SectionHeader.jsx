import React from "react";
import { motion } from "framer-motion";
import { useMode } from "../context/ModeContext";

export default function SectionHeader({ eyebrow, children }) {
  const { theme } = useMode();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 md:mb-14 text-center md:text-start"
    >
      <p
        className="text-sm font-semibold mb-2 transition-colors duration-500"
        style={{ color: theme.accent }}
      >
        {eyebrow}
      </p>
      <h2 className="font-display font-bold tracking-tight text-3xl md:text-5xl leading-[1.1]">
        {children}
      </h2>
    </motion.div>
  );
}
