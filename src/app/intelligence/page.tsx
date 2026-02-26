"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import LykosEnvironment from "@/components/LykosEnvironment";

const IntelligenceNode = dynamic(
  () => import("@/components/IntelligenceNode"),
  { ssr: false }
);
import {
  GLASS_PANEL,
  FRAGMENT_STYLE,
  EASE_CALM,
  DURATION_SLOW,
  DURATION_MED,
  DELAY_INITIAL,
  DELAY_STAGGER,
  DELAY_LATE,
  TYPO,
  SPACE,
  DURATION_AMBIENT,
  DURATION_AMBIENT_SECONDARY,
  DURATION_AMBIENT_GRID,
} from "@/lib/lykos-theme";

/* Unresolved = blind intent: faint, more drift */
const UNRESOLVED_FRAGMENT = {
  background: "rgba(14, 16, 18, 0.28)",
  backdropFilter: "blur(20px) saturate(100%)",
  WebkitBackdropFilter: "blur(20px) saturate(100%)",
  border: "1px solid rgba(255, 255, 255, 0.015)",
  boxShadow: "0 16px 40px -20px rgba(0,0,0,0.4)",
  opacity: 0.72,
};

export default function IntelligencePage() {
  const [mounted, setMounted] = useState(false);
  const [capsuleStable, setCapsuleStable] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => setCapsuleStable(true), 4200);
    return () => clearTimeout(t);
  }, [mounted]);

  return (
    <LykosEnvironment>
      {mounted && (
        <div className="fixed inset-0 pointer-events-none z-[1]" aria-hidden>
          <IntelligenceNode isStable={capsuleStable} />
        </div>
      )}
      <div className={`min-h-screen flex flex-col items-center ${SPACE.pageX} ${SPACE.pageY}`}>
        {/* —— Opening: the primitive —— */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION_SLOW, ease: EASE_CALM }}
          className="w-full max-w-[640px] text-center"
        >
          <p
            className="uppercase mb-10"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: TYPO.label.letterSpacing,
              color: TYPO.label.color,
            }}
          >
            Intelligence
          </p>
          <h1
            className="text-white font-semibold tracking-tight"
            style={TYPO.h1}
          >
            Intent before execution
          </h1>
        </motion.div>

        {/* —— Blind intent: unresolved state —— */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_INITIAL, ease: EASE_CALM }}
          className={`${SPACE.sectionLarge} w-full max-w-[560px] text-center`}
        >
          <p
            className="text-[13px] font-light tracking-tight"
            style={{
              color: "rgba(255,255,255,0.48)",
              letterSpacing: "0.02em",
            }}
          >
            Without observation, intent is blind.
          </p>
          <p
            className="mt-3 text-[11px] tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.22)" }}
          >
            Unresolved
          </p>
        </motion.section>

        {/* Unresolved fragments: more drift, faint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: DELAY_STAGGER, ease: EASE_CALM }}
          className={`relative ${SPACE.block} w-full max-w-[720px] min-h-[140px] flex items-center justify-center`}
        >
          {[
            { label: "Intent", sub: "Unseen", x: "22%", y: "35%", d: 0 },
            { label: "Transaction", sub: "Pre-settlement", x: "78%", y: "28%", d: 2 },
            { label: "Settlement", sub: "Unverified", x: "50%", y: "68%", d: 1 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute rounded-xl px-5 py-4"
              style={{
                ...UNRESOLVED_FRAGMENT,
                left: item.x,
                top: item.y,
                transform: "translate(-50%, -50%)",
                minWidth: 140,
              }}
              animate={{
                y: [0, -10, 4, 0],
                x: [0, 6, -4, 0],
                opacity: [0.72, 0.58, 0.72],
              }}
              transition={{
                duration: DURATION_AMBIENT - 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.d * 2,
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.18em] mb-1"
                style={{ color: "rgba(255,255,255,0.25)" }}
              >
                {item.label}
              </p>
              <p
                className="text-[12px] font-medium tracking-tight"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {item.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* —— Observation —— */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_LATE, ease: EASE_CALM }}
          className={`${SPACE.sectionXl} w-full max-w-[520px] text-center`}
        >
          <p
            className="text-[14px] font-light tracking-tight"
            style={{
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.01em",
            }}
          >
            LyKos observes in the moment before settlement.
          </p>
          <p
            className="mt-4 text-[10px] tracking-[0.22em] uppercase"
            style={{ color: "rgba(102,252,241,0.35)" }}
          >
            Pre-execution
          </p>
        </motion.section>

        {/* —— Verified intent —— */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: 1, ease: EASE_CALM }}
          className={`${SPACE.sectionXl} w-full max-w-[560px] text-center`}
        >
          <p
            className="text-[13px] font-light tracking-tight"
            style={{
              color: "rgba(255,255,255,0.65)",
              letterSpacing: "0.02em",
            }}
          >
            Verified. Then execution.
          </p>
          <p
            className="mt-3 text-[11px] tracking-[0.2em] uppercase"
            style={{ color: "rgba(102,252,241,0.4)" }}
          >
            Verified intent
          </p>
        </motion.section>

        {/* Verified fragments: calmer, clearer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: 1.2, ease: EASE_CALM }}
          className={`relative ${SPACE.blockTight} w-full max-w-[720px] min-h-[140px] flex items-center justify-center`}
        >
          {[
            { label: "Intent", sub: "Clear", depth: "front" as const, x: "28%", y: "38%", d: 0 },
            { label: "Transaction", sub: "Verified", depth: "mid" as const, x: "72%", y: "35%", d: 1.2 },
            { label: "Settlement", sub: "Known", depth: "back" as const, x: "50%", y: "72%", d: 0.6 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute rounded-xl px-5 py-4"
              style={{
                ...FRAGMENT_STYLE(item.depth),
                left: item.x,
                top: item.y,
                transform: "translate(-50%, -50%)",
                minWidth: 140,
              }}
              animate={{ y: [0, -3, 0] }}
              transition={{
                duration: DURATION_AMBIENT_GRID,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.d,
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.18em] mb-1"
                style={{ color: "rgba(102,252,241,0.45)" }}
              >
                {item.label}
              </p>
              <p className="text-[12px] font-medium tracking-tight text-white/88">
                {item.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* —— Closing: safety primitive —— */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: 1.4, ease: EASE_CALM }}
          className={`${SPACE.sectionXl} w-full max-w-[480px]`}
        >
          <div
            className="rounded-2xl px-8 py-8 text-center"
            style={GLASS_PANEL}
          >
            <p
              className="text-[11px] tracking-[0.2em] uppercase mb-4"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              Safety primitive
            </p>
            <p
              className="text-[14px] font-light leading-relaxed tracking-tight"
              style={{
                color: "rgba(255,255,255,0.82)",
                letterSpacing: "0.01em",
              }}
            >
              What you sign is what you see—before it is irreversible.
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.8, ease: EASE_CALM }}
          className={`${SPACE.footer} uppercase`}
          style={{
            fontSize: TYPO.footer.fontSize,
            letterSpacing: TYPO.footer.letterSpacing,
            color: TYPO.footer.color,
          }}
        >
          Pre-execution intelligence
        </motion.p>
      </div>
    </LykosEnvironment>
  );
}
