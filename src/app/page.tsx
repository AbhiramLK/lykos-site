"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  EASE_CALM,
  BG_GRADIENT,
  DURATION_AMBIENT,
  DURATION_AMBIENT_SECONDARY,
  DURATION_AMBIENT_GRID,
} from "@/lib/lykos-theme";

const IntelligenceNode = dynamic(
  () => import("@/components/IntelligenceNode"),
  { ssr: false }
);

const FONT_DISPLAY =
  "ui-sans-serif, system-ui, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

const GLASS_PANEL = {
  background: "rgba(12, 13, 14, 0.58)",
  backdropFilter: "blur(28px) saturate(110%)",
  WebkitBackdropFilter: "blur(28px) saturate(110%)",
  border: "1px solid rgba(255, 255, 255, 0.04)",
  boxShadow:
    "0 0 0 1px rgba(255,255,255,0.02) inset, " +
    "0 32px 64px -24px rgba(0,0,0,0.65), " +
    "0 64px 160px -48px rgba(0,0,0,0.4), " +
    "0 0 100px -50px rgba(70,190,185,0.04)",
};

/* Observation fragment — minimal framing, depth via opacity/scale */
const FRAGMENT_STYLE = (depth: "front" | "mid" | "back") => ({
  background: "rgba(14, 16, 18, 0.42)",
  backdropFilter: "blur(20px) saturate(100%)",
  WebkitBackdropFilter: "blur(20px) saturate(100%)",
  border: "1px solid rgba(255, 255, 255, 0.02)",
  boxShadow:
    depth === "front"
      ? "0 24px 48px -24px rgba(0,0,0,0.4)"
      : "0 16px 40px -20px rgba(0,0,0,0.35)",
  opacity: depth === "back" ? 0.88 : 1,
});

function useCursorEffects(panelRef: React.RefObject<HTMLElement | null>) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const proximityCenter = useMotionValue(0);
  const proximityPanel = useMotionValue(0);

  const spring = { stiffness: 42, damping: 26 };
  const cursorSpring = { stiffness: 32, damping: 20 };
  const xSmooth = useSpring(x, spring);
  const ySmooth = useSpring(y, spring);
  const cursorXSpring = useSpring(cursorX, cursorSpring);
  const cursorYSpring = useSpring(cursorY, cursorSpring);

  const tx = useTransform(xSmooth, [0, 1], [-12, 12]);
  const ty = useTransform(ySmooth, [0, 1], [-8, 8]);
  const rotateX = useTransform(ySmooth, [0, 1], [2, -2]);
  const rotateY = useTransform(xSmooth, [0, 1], [-2, 2]);

  const glowOpacity = useTransform(
    [proximityCenter, proximityPanel],
    ([c, p]: number[]) => Math.min(0.09, 0.028 + c * 0.032 + p * 0.02)
  );
  const centerGlowOpacity = useTransform(
    proximityCenter,
    [0, 1],
    [0.008, 0.035]
  );

  const handleMove = useCallback(
    (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = e.clientX;
      const cy = e.clientY;
      x.set(cx / w);
      y.set(cy / h);
      cursorX.set(cx);
      cursorY.set(cy);

      const centerX = w / 2;
      const centerY = h / 2;
      const distC = Math.hypot(cx - centerX, cy - centerY);
      const proxC =
        distC < 90 ? 1 : distC > 380 ? 0 : 1 - (distC - 90) / 290;
      proximityCenter.set(proxC);

      if (panelRef.current) {
        const rect = panelRef.current.getBoundingClientRect();
        const px = rect.left + rect.width / 2;
        const py = rect.top + rect.height / 2;
        const distP = Math.hypot(cx - px, cy - py);
        const proxP =
          distP < 100 ? 1 : distP > 360 ? 0 : 1 - (distP - 100) / 260;
        proximityPanel.set(proxP);
      } else {
        proximityPanel.set(0);
      }
    },
    [
      x,
      y,
      cursorX,
      cursorY,
      proximityCenter,
      proximityPanel,
      panelRef,
    ]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [handleMove]);

  return {
    tx,
    ty,
    rotateX,
    rotateY,
    cursorXSpring,
    cursorYSpring,
    glowOpacity,
    centerGlowOpacity,
  };
}

const IDLE_MS = 5200;

function useIdle() {
  const [idle, setIdle] = useState(false);
  const lastScroll = useRef(0);
  const lastMove = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const check = () => {
      const now = Date.now();
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setIdle(true);
      }, IDLE_MS);
    };
    const onScroll = () => {
      lastScroll.current = window.scrollY;
      setIdle(false);
      check();
    };
    const onMove = () => {
      lastMove.current = Date.now();
      setIdle(false);
      check();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    check();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  return idle;
}

export default function Page() {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    tx,
    ty,
    rotateX,
    rotateY,
    cursorXSpring,
    cursorYSpring,
    glowOpacity,
    centerGlowOpacity,
  } = useCursorEffects(panelRef);
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isIdle = useIdle();
  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });
  const scrollProgressSmooth = useSpring(scrollYProgress, {
    stiffness: 32,
    damping: 28,
    restDelta: 0.0006,
  });

  /* Unified scene crossfades — long overlap, no hard cuts */
  const scene1Opacity = useTransform(
    scrollProgressSmooth,
    [0, 0.12, 0.22, 0.32, 0.42],
    [1, 0.75, 0.4, 0.12, 0]
  );
  const scene1Y = useTransform(scrollProgressSmooth, [0, 0.4], [0, -12]);
  const scene2Opacity = useTransform(
    scrollProgressSmooth,
    [0.08, 0.2, 0.32, 0.44, 0.56, 0.68],
    [0, 0.25, 0.7, 1, 0.7, 0]
  );
  const scene2Y = useTransform(scrollProgressSmooth, [0.15, 0.38, 0.62], [16, 0, -10]);
  const scene3Opacity = useTransform(
    scrollProgressSmooth,
    [0.32, 0.44, 0.56, 0.68, 0.8, 0.9],
    [0, 0.3, 0.85, 1, 0.75, 0]
  );
  const scene3Y = useTransform(scrollProgressSmooth, [0.4, 0.58, 0.76], [14, 0, -10]);
  const scene4Opacity = useTransform(
    scrollProgressSmooth,
    [0.62, 0.74, 0.84, 0.92, 1],
    [0, 0.35, 0.85, 1, 0]
  );
  const scene4Y = useTransform(scrollProgressSmooth, [0.7, 0.86], [12, 0]);
  const scene5Opacity = useTransform(
    scrollProgressSmooth,
    [0.72, 0.84, 0.94, 1],
    [0, 0.4, 1, 1]
  );
  const scene5Y = useTransform(scrollProgressSmooth, [0.78, 0.92], [10, 0]);
  const scene5Scale = useTransform(scrollProgressSmooth, [0.76, 0.9], [0.98, 1]);

  const navOpacity = useTransform(scrollProgressSmooth, [0, 0.06, 0.2], [1, 0.92, 0.82]);

  return (
    <>
      {/* Fixed ambient layer — lighting, grid, particles persist across all scenes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.6, ease: EASE_CALM }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ fontFamily: FONT_DISPLAY }}
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{ background: BG_GRADIENT }}
        />
        {/* Volumetric light — slow shifting falloff */}
        <motion.div
          className="absolute pointer-events-none"
          animate={{
            opacity: [0.92, 1, 0.92],
            top: ["18%", "24%", "18%"],
          }}
          transition={{
            duration: DURATION_AMBIENT,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "140vmax",
            height: "100vmax",
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(24,26,28,0.32) 0%, rgba(14,15,16,0.1) 40%, transparent 70%)",
          }}
        />
        {/* Secondary light — subtle drift (unified pacing) */}
        <motion.div
          className="absolute pointer-events-none"
          animate={{
            opacity: [0.4, 0.7, 0.4],
            x: ["-5%", "3%", "-5%"],
          }}
          transition={{
            duration: DURATION_AMBIENT_SECONDARY,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: "50%",
            top: "45%",
            width: "80vmax",
            height: "60vmax",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(22,26,30,0.08) 0%, transparent 65%)",
            filter: "blur(24px)",
          }}
        />
        {/* Grid — micro opacity breathing */}
        <div className="absolute inset-0" style={{ perspective: "1200px" }}>
          {mounted ? (
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: [0.82, 1, 0.82] }}
              transition={{
                duration: DURATION_AMBIENT_GRID,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)
                `,
                backgroundSize: "72px 72px",
                x: tx,
                y: ty,
                rotateX,
                rotateY,
              }}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
                `,
                backgroundSize: "72px 72px",
              }}
            />
          )}
        </div>
        {/* Animated noise — depth shimmer (unified pacing) */}
        <motion.div
          className="absolute inset-0 mix-blend-overlay pointer-events-none"
          animate={{
            opacity: [0.018, 0.038, 0.018],
            x: [0, 2, 0],
            y: [0, -1, 0],
          }}
          transition={{
            duration: DURATION_AMBIENT,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "120% 120%",
          }}
        />
        {/* Depth shimmer — faint center glow (unified pacing) */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.02, 0.05, 0.02] }}
          transition={{
            duration: DURATION_AMBIENT,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: "50%",
            top: "50%",
            width: "100%",
            height: "100%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(40,48,52,0.12) 0%, transparent 60%)",
            filter: "blur(40px)",
            zIndex: 0,
          }}
        />
        {/* Far-background particles / fragments */}
        {[
          { left: "12%", top: "22%", d: 24 },
          { left: "88%", top: "18%", d: 18 },
          { left: "24%", top: "72%", d: 14 },
          { left: "76%", top: "68%", d: 20 },
          { left: "50%", top: "38%", d: 12 },
          { left: "8%", top: "52%", d: 16 },
          { left: "92%", top: "48%", d: 14 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            animate={{
              opacity: [0.02, 0.05, 0.02],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: DURATION_AMBIENT,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.2,
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.d,
              height: p.d,
              background: "rgba(255,255,255,0.04)",
              filter: "blur(8px)",
              zIndex: 0,
            }}
          />
        ))}
        <motion.div
          className="absolute rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.8, delay: 0.6 }}
          style={{
            width: "min(90vw, 420px)",
            height: "min(90vw, 420px)",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle at 50% 50%, rgba(40,52,52,0.18) 0%, rgba(28,38,38,0.06) 45%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <IntelligenceNode isStable={isIdle} />

        {/* Cursor proximity glow — soft, reacts to important elements */}
        <motion.div
          className="fixed pointer-events-none"
          style={{
            width: 100,
            height: 100,
            left: cursorXSpring,
            top: cursorYSpring,
            x: "-50%",
            y: "-50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(102,252,241,0.03) 35%, transparent 65%)",
            filter: "blur(20px)",
            opacity: glowOpacity,
            zIndex: 2,
          }}
          aria-hidden
        />

        {/* Center glow shift when cursor near transaction cluster */}
        <motion.div
          className="fixed pointer-events-none rounded-full"
          style={{
            width: 320,
            height: 320,
            left: "50%",
            top: "50%",
            x: "-50%",
            y: "-50%",
            background:
              "radial-gradient(circle, rgba(70,180,175,0.08) 0%, rgba(50,120,118,0.03) 45%, transparent 65%)",
            filter: "blur(40px)",
            opacity: centerGlowOpacity,
            zIndex: 1,
          }}
          aria-hidden
        />
      </motion.div>

      {/* Glass nav — interface overlay, fades on scroll */}
      <motion.nav
        style={{
          opacity: navOpacity,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: "clamp(1rem, 4vw, 1.5rem)",
          paddingRight: "clamp(1rem, 4vw, 1.5rem)",
          background: "rgba(6, 7, 8, 0.28)",
          backdropFilter: "blur(20px) saturate(100%)",
          WebkitBackdropFilter: "blur(20px) saturate(100%)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.02)",
          fontFamily: FONT_DISPLAY,
        }}
        className="pointer-events-auto"
      >
        <a
          href="/"
          className="text-white font-medium tracking-tight text-[15px] hover:opacity-90 transition-opacity"
          style={{
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.92)",
          }}
        >
          LyKos
        </a>
        <div className="flex items-center gap-6 sm:gap-8">
          <a
            href="/intelligence"
            className="text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Intelligence
          </a>
          <a
            href="/security"
            className="text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Security
          </a>
          <a
            href="/about"
            className="text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            About
          </a>
          <a
            href="/docs"
            className="text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Docs
          </a>
          <a
            href="/contact"
            className="text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Contact
          </a>
          <a
            href="/app"
            className="ml-2 sm:ml-4 px-4 py-2 rounded-lg text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              color: "rgba(255,255,255,0.88)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.07)";
              e.currentTarget.style.borderColor = "rgba(102, 252, 241, 0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.06)";
            }}
          >
            Launch App
          </a>
        </div>
      </motion.nav>

      {/* Scroll driver — transparent so ambient layer stays visible; five scenes */}
      <div
        ref={scrollRef}
        className="relative z-10 min-h-screen"
        style={{ height: "500vh" }}
      >
        {/* Scene 1: Intelligence philosophy — verification before irreversibility */}
        <div className="sticky top-0 h-screen flex items-center justify-center px-14 sm:px-28 py-36">
          <motion.div
            style={{
              opacity: scene1Opacity,
              y: scene1Y,
              width: "100%",
              maxWidth: "820px",
            }}
            className="flex flex-col items-center justify-center text-center"
          >
            <h2
              className="text-white font-semibold tracking-tight"
              style={{
                fontSize: "clamp(2rem, 5.5vw, 3.5rem)",
                lineHeight: 1.2,
                letterSpacing: "-0.03em",
                textShadow: "0 1px 32px rgba(0,0,0,0.35)",
                paddingLeft: "0.5em",
                paddingRight: "0.5em",
              }}
            >
              Verification before irreversibility
            </h2>
            <p
              className="mt-12 text-[12px] tracking-[0.22em] uppercase"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Principle
            </p>
          </motion.div>
        </div>

        {/* Scene 2: Transaction intelligence — scattered observation fragments (calm when capsule stabilizes) */}
        <div className="sticky top-0 h-screen flex items-center justify-center px-14 sm:px-28 py-36">
          <motion.div
            style={{
              opacity: scene2Opacity,
              y: scene2Y,
              width: "100%",
              maxWidth: "100%",
              minHeight: "60vh",
            }}
            className="relative flex flex-col items-center justify-center"
          >
            <motion.div
              ref={panelRef}
              className="rounded-xl px-5 py-4 absolute"
              style={{
                ...FRAGMENT_STYLE("front"),
                left: "32%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                minWidth: 160,
              }}
              animate={{
                y: [0, isIdle ? -2.5 : -5, 0],
                x: [0, isIdle ? 1.5 : 3, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.16em] mb-1" style={{ color: "rgba(102,252,241,0.38)" }}>
                Real-time verification
              </p>
              <p className="text-[13px] font-medium tracking-tight text-white/85">
                Intent & settlement
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("mid"),
                left: "68%",
                top: "38%",
                transform: "translate(-50%, -50%)",
                minWidth: 140,
              }}
              animate={{
                y: [0, isIdle ? 3 : 6, 0],
                x: [0, isIdle ? -2 : -4, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.14em] mb-0.5" style={{ color: "rgba(255,255,255,0.32)" }}>
                Signal
              </p>
              <p className="text-[12px] font-medium tracking-tight text-white/75">
                Flow
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("back"),
                left: "52%",
                top: "58%",
                transform: "translate(-50%, -50%)",
                minWidth: 130,
              }}
              animate={{
                y: [0, isIdle ? -2 : -4, 0],
                x: [0, isIdle ? 2.5 : 5, 0],
              }}
              transition={{
                duration: isIdle ? 32 : DURATION_AMBIENT_SECONDARY,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4,
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.14em] mb-0.5" style={{ color: "rgba(102,252,241,0.35)" }}>
                Security
              </p>
              <p className="text-[12px] font-medium tracking-tight text-white/70">
                Layer
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("back"),
                left: "22%",
                top: "58%",
                transform: "translate(-50%, -50%)",
                minWidth: 120,
              }}
              animate={{
                y: [0, isIdle ? 2.5 : 5, 0],
                x: [0, isIdle ? -1.5 : -3, 0],
              }}
              transition={{
                duration: isIdle ? 32 : DURATION_AMBIENT_SECONDARY,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <p className="text-[9px] uppercase tracking-[0.12em] mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                Observation
              </p>
              <p className="text-[11px] font-medium tracking-tight text-white/65">
                Live
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("mid"),
                left: "78%",
                top: "54%",
                transform: "translate(-50%, -50%)",
                minWidth: 125,
              }}
              animate={{
                y: [0, isIdle ? -3 : -6, 0],
                x: [0, isIdle ? 1 : 2, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3,
              }}
            >
              <p className="text-[9px] uppercase tracking-[0.12em] mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                Channel
              </p>
              <p className="text-[11px] font-medium tracking-tight text-white/70">
                Secure
              </p>
            </motion.div>
            <p
              className="absolute bottom-0 left-0 right-0 text-center text-[10px] tracking-[0.18em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)" }}
            >
              Transaction layer
            </p>
          </motion.div>
        </div>

        {/* Scene 3: Security posture — scattered observation fragments (calm when capsule stabilizes) */}
        <div className="sticky top-0 h-screen flex items-center justify-center px-14 sm:px-28 py-36">
          <motion.div
            style={{
              opacity: scene3Opacity,
              y: scene3Y,
              width: "100%",
              maxWidth: "100%",
              minHeight: "55vh",
            }}
            className="relative flex flex-col items-center justify-center"
          >
            <motion.div
              className="rounded-xl px-5 py-4 absolute"
              style={{
                ...FRAGMENT_STYLE("front"),
                left: "38%",
                top: "44%",
                transform: "translate(-50%, -50%)",
                minWidth: 150,
              }}
              animate={{
                y: [0, isIdle ? -2.5 : -5, 0],
                x: [0, isIdle ? 2 : 4, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.14em] mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                Wallet protection
              </p>
              <p className="text-[13px] font-medium tracking-tight" style={{ color: "rgba(102, 252, 241, 0.48)" }}>
                Active
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("mid"),
                left: "64%",
                top: "48%",
                transform: "translate(-50%, -50%)",
                minWidth: 130,
              }}
              animate={{
                y: [0, isIdle ? 3 : 6, 0],
                x: [0, isIdle ? -1.5 : -3, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.14em] mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                Monitoring
              </p>
              <p className="text-[12px] font-medium tracking-tight text-white/75">
                24/7
              </p>
            </motion.div>
            <motion.div
              className="rounded-xl px-4 py-3 absolute"
              style={{
                ...FRAGMENT_STYLE("back"),
                left: "52%",
                top: "62%",
                transform: "translate(-50%, -50%)",
                minWidth: 110,
              }}
              animate={{
                y: [0, isIdle ? -2 : -4, 0],
                x: [0, isIdle ? 1 : 2, 0],
              }}
              transition={{
                duration: isIdle ? 30 : DURATION_AMBIENT,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <p className="text-[9px] uppercase tracking-[0.12em] mb-0.5" style={{ color: "rgba(102,252,241,0.32)" }}>
                Shield
              </p>
              <p className="text-[11px] font-medium tracking-tight text-white/65">
                On
              </p>
            </motion.div>
            <p
              className="absolute bottom-0 left-0 right-0 text-center text-[10px] tracking-[0.18em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)" }}
            >
              Security layer
            </p>
          </motion.div>
        </div>

        {/* Scene 4: Architecture — system maturity, structural visual */}
        <div className="sticky top-0 h-screen flex items-center justify-center px-14 sm:px-28 py-36">
          <motion.div
            style={{
              opacity: scene4Opacity,
              y: scene4Y,
              width: "100%",
              maxWidth: "720px",
            }}
            className="relative flex flex-col items-center justify-center text-center"
          >
            {/* Faint structural grid — data architecture, not logo */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
                `,
                backgroundSize: "48px 48px",
                maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
                WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
              }}
            />
            <h2
              className="text-white font-medium tracking-tight relative z-10"
              style={{
                fontSize: "clamp(1.65rem, 4vw, 2.5rem)",
                lineHeight: 1.3,
                letterSpacing: "0.02em",
                textShadow: "0 1px 24px rgba(0,0,0,0.3)",
                paddingLeft: "0.5em",
                paddingRight: "0.5em",
                fontWeight: 500,
              }}
            >
              Structural integrity
            </h2>
            <p className="mt-10 text-[11px] tracking-[0.22em] uppercase relative z-10" style={{ color: "rgba(255,255,255,0.28)" }}>
              Architecture · Mature
            </p>
          </motion.div>
        </div>

        {/* Scene 5: Launch App gateway */}
        <div className="sticky top-0 h-screen flex items-center justify-center px-14 sm:px-28 py-36">
          <motion.div
            style={{
              opacity: scene5Opacity,
              y: scene5Y,
              scale: scene5Scale,
              width: "100%",
              maxWidth: "340px",
            }}
            className="flex flex-col items-center justify-center"
          >
            <div
              className="w-full flex flex-col items-center rounded-2xl px-9 py-11 sm:px-12 sm:py-12"
              style={GLASS_PANEL}
            >
              <motion.h1
                className="text-white font-semibold tracking-tight text-center mb-9"
                style={{
                  fontSize: "clamp(2rem, 5.5vw, 3.25rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.04em",
                  textShadow: "0 1px 24px rgba(0,0,0,0.4)",
                }}
              >
                LyKos
              </motion.h1>
              <motion.a
                href="/app"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-white text-[12px] font-medium tracking-[0.14em] uppercase transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(102,252,241,0.15)]"
                style={{
                  background: "rgba(18, 19, 20, 0.88)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.04)",
                  boxShadow:
                    "0 0 0 1px rgba(0,0,0,0.2) inset, 0 6px 24px -6px rgba(0,0,0,0.5)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(22, 23, 24, 0.92)";
                  e.currentTarget.style.borderColor =
                    "rgba(102, 252, 241, 0.06)";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 1px rgba(0,0,0,0.15) inset, 0 6px 28px -6px rgba(0,0,0,0.5), 0 0 48px -16px rgba(102,252,241,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(18, 19, 20, 0.88)";
                  e.currentTarget.style.borderColor =
                    "rgba(255, 255, 255, 0.04)";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 1px rgba(0,0,0,0.2) inset, 0 6px 24px -6px rgba(0,0,0,0.5)";
                }}
              >
                Launch App
              </motion.a>
              <p className="mt-5 text-[10px] tracking-[0.2em] uppercase text-center" style={{ color: "rgba(255,255,255,0.24)" }}>
                Entry
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
