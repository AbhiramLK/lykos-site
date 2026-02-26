"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GLASS_PANEL,
  BG_GRADIENT,
  EASE_CALM,
  DURATION_SLOW,
  DURATION_AMBIENT,
  TYPO,
} from "@/lib/lykos-theme";

export default function Page(): React.ReactElement {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: BG_GRADIENT }}
    >
      {/* Depth lighting — consistent with rest of site */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(24,26,28,0.28) 0%, transparent 60%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: DURATION_SLOW, ease: EASE_CALM }}
        className="relative rounded-2xl px-10 py-14 sm:px-14 sm:py-16 overflow-hidden"
        style={{ ...GLASS_PANEL, maxWidth: 400 }}
      >
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(102,252,241,0.04), transparent)",
          }}
          animate={{ top: ["0%", "100%"] }}
          transition={{
            duration: DURATION_AMBIENT - 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <h1
          className="text-center text-white font-semibold tracking-tight"
          style={{
            fontSize: TYPO.h1Small.fontSize,
            lineHeight: TYPO.h1Small.lineHeight,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          LyKos Secure Gateway
        </h1>
        <p
          className="text-center font-mono text-[12px] tracking-[0.14em] uppercase"
          style={{ color: TYPO.accent }}
        >
          Secure environment initializing
        </p>
        <p
          className="text-center mt-4 text-[11px] tracking-[0.2em] uppercase"
          style={{ color: TYPO.caption.color }}
        >
          entering wallet intelligence system...
        </p>
      </motion.div>
    </div>
  );
}
