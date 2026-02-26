"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import LykosEnvironment from "@/components/LykosEnvironment";
import {
  GLASS_PANEL,
  EASE_CALM,
  DURATION_SLOW,
  DURATION_MED,
  DELAY_INITIAL,
  DELAY_STAGGER,
  DELAY_LATE,
  TYPO,
  SPACE,
  DURATION_AMBIENT,
} from "@/lib/lykos-theme";

/* Subtle indicator — presence, not a feature card */
const AWARENESS_INDICATOR = {
  background: "rgba(14, 16, 18, 0.35)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255, 255, 255, 0.02)",
  boxShadow: "0 12px 32px -16px rgba(0,0,0,0.35)",
};

export default function SecurityPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <LykosEnvironment>
      <div className={`min-h-screen flex flex-col items-center ${SPACE.pageX} ${SPACE.pageY}`}>
        {/* —— Opening: calm, continuous —— */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION_SLOW, ease: EASE_CALM }}
          className="w-full max-w-[560px] text-center"
        >
          <p
            className="uppercase mb-10"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: TYPO.label.letterSpacing,
              color: TYPO.label.color,
            }}
          >
            Security
          </p>
          <h1
            className="text-white font-semibold tracking-tight"
            style={TYPO.h1}
          >
            Continuous protection
          </h1>
        </motion.div>

        {/* —— One line: quiet awareness —— */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_INITIAL, ease: EASE_CALM }}
          className={`${SPACE.block} text-center font-light tracking-tight max-w-[44ch] mx-auto`}
          style={{
            fontSize: TYPO.body.fontSize,
            color: TYPO.body.color,
            letterSpacing: TYPO.body.letterSpacing,
          }}
        >
          LyKos watches over the wallet environment. Quiet awareness of posture and exposure—nothing more, nothing less.
        </motion.p>

        {/* —— Silent monitoring: central presence + floating indicators —— */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: DELAY_STAGGER, ease: EASE_CALM }}
          className={`relative ${SPACE.section} w-full max-w-[640px] aspect-[1.2] flex items-center justify-center`}
        >
          {/* Central: soft environment boundary (wallet space) */}
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: "min(50vw, 220px)",
              height: "min(50vw, 220px)",
              background:
                "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(20,24,26,0.25) 0%, rgba(12,14,16,0.08) 50%, transparent 75%)",
              border: "1px solid rgba(255,255,255,0.02)",
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Floating indicators: posture, exposure, awareness — very subtle, slow */}
          {[
            { label: "Posture", x: "18%", y: "32%", d: 0 },
            { label: "Exposure", x: "82%", y: "28%", d: 3 },
            { label: "Awareness", x: "50%", y: "12%", d: 1.5 },
            { label: "Presence", x: "22%", y: "72%", d: 2 },
            { label: "Watch", x: "78%", y: "68%", d: 0.8 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute rounded-lg px-4 py-2.5"
              style={{
                ...AWARENESS_INDICATOR,
                left: item.x,
                top: item.y,
                transform: "translate(-50%, -50%)",
                minWidth: 100,
              }}
              animate={{
                y: [0, -5, 0],
                x: [0, 3, 0],
                opacity: [0.85, 0.6, 0.85],
              }}
              transition={{
                duration: DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.d,
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.2em] text-center whitespace-nowrap"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* —— Minimal reinforcement —— */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_LATE, ease: EASE_CALM }}
          className={`${SPACE.block} text-center font-light tracking-[0.06em] max-w-[36ch] mx-auto`}
          style={{ fontSize: TYPO.bodySmall.fontSize, color: "rgba(255,255,255,0.38)" }}
        >
          No alarms by default. Just presence. You see what matters when it matters.
        </motion.p>

        {/* —— Single closing panel: calm, no marketing —— */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: 1.1, ease: EASE_CALM }}
          className={`${SPACE.sectionXl} w-full max-w-[420px]`}
        >
          <div
            className="rounded-2xl px-8 py-8 text-center"
            style={GLASS_PANEL}
          >
            <p
              className="text-[10px] tracking-[0.2em] uppercase mb-4"
              style={{ color: "rgba(255,255,255,0.26)" }}
            >
              Wallet safety
            </p>
            <p
              className="text-[14px] font-light leading-relaxed tracking-tight"
              style={{
                color: "rgba(255,255,255,0.78)",
                letterSpacing: "0.01em",
              }}
            >
              We don’t hold your keys. We maintain awareness—so you see what matters.
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5, ease: EASE_CALM }}
          className={`${SPACE.footer} uppercase`}
          style={{
            fontSize: TYPO.footer.fontSize,
            letterSpacing: TYPO.footer.letterSpacing,
            color: TYPO.footer.color,
          }}
        >
          Quiet watch
        </motion.p>
      </div>
    </LykosEnvironment>
  );
}
