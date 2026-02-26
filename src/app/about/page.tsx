"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import LykosEnvironment from "@/components/LykosEnvironment";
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
} from "@/lib/lykos-theme";

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <LykosEnvironment>
      <div className={`min-h-screen flex flex-col items-center ${SPACE.pageX} ${SPACE.pageY}`}>
        {/* —— Belief: verification before irreversibility —— */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DURATION_SLOW, ease: EASE_CALM }}
          className="w-full max-w-[600px] text-center"
        >
          <p
            className="uppercase mb-10"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: TYPO.label.letterSpacing,
              color: TYPO.label.color,
            }}
          >
            About
          </p>
          <h1
            className="text-white font-semibold tracking-tight"
            style={TYPO.h1}
          >
            Verification before irreversible execution
          </h1>
        </motion.div>

        {/* —— Why: one line, no company story —— */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_INITIAL, ease: EASE_CALM }}
          className={`${SPACE.block} text-center font-light tracking-tight max-w-[42ch] mx-auto`}
          style={{
            fontSize: TYPO.body.fontSize,
            color: TYPO.body.color,
            letterSpacing: TYPO.body.letterSpacing,
          }}
        >
          Irreversible systems demand a layer that sees intent before settlement. LyKos exists to make that layer visible and reliable.
        </motion.p>

        {/* —— Philosophy beats: intent, responsibility, maturity —— */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_STAGGER, ease: EASE_CALM }}
          className={`${SPACE.sectionLarge} w-full max-w-[520px] space-y-16 sm:space-y-20`}
        >
          <div className="text-center">
            <p
              className="text-[13px] font-light tracking-tight"
              style={{
                color: "rgba(255,255,255,0.62)",
                letterSpacing: "0.02em",
              }}
            >
              Intent deserves to be seen before it is executed.
            </p>
          </div>
          <div className="text-center">
            <p
              className="text-[13px] font-light tracking-tight"
              style={{
                color: "rgba(255,255,255,0.62)",
                letterSpacing: "0.02em",
              }}
            >
              Responsibility lives in the layer between action and outcome.
            </p>
          </div>
          <div className="text-center">
            <p
              className="text-[13px] font-light tracking-tight"
              style={{
                color: "rgba(255,255,255,0.62)",
                letterSpacing: "0.02em",
              }}
            >
              System maturity means the system reveals itself before it commits.
            </p>
          </div>
        </motion.section>

        {/* —— Subtle visual continuity: philosophy fragments (intelligence/security feel) —— */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: DELAY_LATE, ease: EASE_CALM }}
          className={`relative ${SPACE.section} w-full max-w-[560px] min-h-[100px] flex items-center justify-center`}
        >
          {[
            { word: "Intent", depth: "front" as const, x: "24%", y: "40%", d: 0, minW: 120 },
            { word: "Responsibility", depth: "back" as const, x: "76%", y: "35%", d: 2, minW: 140 },
            { word: "Maturity", depth: "mid" as const, x: "50%", y: "75%", d: 1, minW: 120 },
          ].map((item) => (
            <motion.div
              key={item.word}
              className="absolute rounded-lg px-4 py-2.5"
              style={{
                ...FRAGMENT_STYLE(item.depth),
                left: item.x,
                top: item.y,
                transform: "translate(-50%, -50%)",
                minWidth: item.minW ?? 120,
              }}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.d,
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.2em] whitespace-nowrap"
                style={{ color: "rgba(102,252,241,0.38)" }}
              >
                {item.word}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* —— Single closing panel: why, not who —— */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: 1, ease: EASE_CALM }}
          className={`${SPACE.sectionXl} w-full max-w-[440px]`}
        >
          <div
            className="rounded-2xl px-8 py-8 text-center"
            style={GLASS_PANEL}
          >
            <p
              className="text-[10px] tracking-[0.2em] uppercase mb-4"
              style={{ color: "rgba(255,255,255,0.26)" }}
            >
              Philosophy
            </p>
            <p
              className="text-[14px] font-light leading-relaxed tracking-tight"
              style={{
                color: "rgba(255,255,255,0.78)",
                letterSpacing: "0.01em",
              }}
            >
              Visibility before exposure. The wallet and the transaction at the centre. Everything serves that.
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3, ease: EASE_CALM }}
          className={`${SPACE.footer} uppercase`}
          style={{
            fontSize: TYPO.footer.fontSize,
            letterSpacing: TYPO.footer.letterSpacing,
            color: TYPO.footer.color,
          }}
        >
          LyKos
        </motion.p>
      </div>
    </LykosEnvironment>
  );
}
