import React from "react";
import { motion } from "framer-motion";

// A card with a soft light that follows the cursor (Apple-style hover).
// Usage: <SpotlightCard as="a" href="..." className="p-6">...</SpotlightCard>
export default function SpotlightCard({ as = "div", className = "", children, onMouseMove, ...rest }) {
  const Comp = motion[as] || motion.div;

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    onMouseMove?.(e);
  };

  return (
    <Comp
      onMouseMove={handleMove}
      className={`apple-card spotlight ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  );
}
