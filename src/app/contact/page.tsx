"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import LykosEnvironment from "@/components/LykosEnvironment";
import {
  GLASS_PANEL,
  EASE_CALM,
  DURATION_SLOW,
  DURATION_MED,
  DELAY_STAGGER,
  DELAY_LATE,
  TYPO,
  SPACE,
} from "@/lib/lykos-theme";

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <LykosEnvironment>
      <div
        className={`min-h-screen flex flex-col items-center justify-center ${SPACE.pageX} ${SPACE.pageY}`}
      >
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
            Contact
          </p>
          <h1
            className="text-white font-semibold tracking-tight"
            style={TYPO.h1Small}
          >
            Institutional access
          </h1>
          <p
            className="mt-14 max-w-[44ch] mx-auto font-light leading-relaxed tracking-tight"
            style={{
              fontSize: TYPO.body.fontSize,
              letterSpacing: TYPO.body.letterSpacing,
              color: TYPO.body.color,
            }}
          >
            For partnerships, enterprise, or formal inquiries, use the channel below. We respond to qualified requests without noise.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: DELAY_STAGGER, ease: EASE_CALM }}
          className={`${SPACE.section} rounded-2xl px-10 py-8 max-w-[380px] w-full`}
          style={GLASS_PANEL}
        >
          <p
            className="uppercase mb-5"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: "0.2em",
              color: TYPO.caption.color,
            }}
          >
            Inquiries
          </p>
          <a
            href="mailto:institutional@lykos.io"
            className="font-light tracking-tight transition-opacity duration-300 hover:opacity-90"
            style={{ fontSize: TYPO.body.fontSize, color: "rgba(255,255,255,0.88)" }}
          >
            institutional@lykos.io
          </a>
          <p
            className="mt-6 uppercase"
            style={{
              fontSize: TYPO.footer.fontSize,
              letterSpacing: "0.16em",
              color: "rgba(255,255,255,0.22)",
            }}
          >
            Qualified requests only
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_LATE, ease: EASE_CALM }}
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
