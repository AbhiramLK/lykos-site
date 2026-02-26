"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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

export default function DocsPage() {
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
          className="w-full max-w-[600px] text-center"
        >
          <p
            className="uppercase mb-10"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: TYPO.label.letterSpacing,
              color: TYPO.accent,
            }}
          >
            Docs
          </p>
          <h1
            className="text-white font-semibold tracking-tight"
            style={TYPO.h1Small}
          >
            Technical gateway
          </h1>
          <p
            className={`mt-14 max-w-[42ch] mx-auto font-light leading-relaxed tracking-tight`}
            style={{
              fontSize: TYPO.body.fontSize,
              letterSpacing: TYPO.body.letterSpacing,
              color: TYPO.body.color,
            }}
          >
            Architecture and API documentation are in preparation. This space will host references for integration and system design.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_SLOW, delay: DELAY_STAGGER, ease: EASE_CALM }}
          className={`${SPACE.section} rounded-2xl px-8 py-7 max-w-[400px] w-full`}
          style={GLASS_PANEL}
        >
          <p
            className="uppercase mb-4"
            style={{
              fontSize: TYPO.label.fontSize,
              letterSpacing: "0.2em",
              color: TYPO.caption.color,
            }}
          >
            Coming
          </p>
          <p
            className="font-light leading-relaxed mb-6"
            style={{
              fontSize: TYPO.bodySmall.fontSize,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            API reference, architecture overview, and integration guides will be published here.
          </p>
          <Link
            href="/"
            className="inline-block text-[11px] tracking-[0.14em] uppercase font-medium transition-opacity duration-300 hover:opacity-80"
            style={{ color: TYPO.accent }}
          >
            Return home
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: DURATION_MED, delay: DELAY_LATE, ease: EASE_CALM }}
          className={`${SPACE.footer} uppercase`}
          style={{
            fontSize: TYPO.footer.fontSize,
            letterSpacing: "0.18em",
            color: TYPO.footer.color,
          }}
        >
          Structure · Mature
        </motion.p>
      </div>
    </LykosEnvironment>
  );
}
