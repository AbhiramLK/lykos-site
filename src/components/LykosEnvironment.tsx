"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  FONT_DISPLAY,
  EASE_CALM,
  DURATION_PAGE,
  DURATION_AMBIENT,
  DURATION_AMBIENT_SECONDARY,
  DURATION_AMBIENT_GRID,
  BG_GRADIENT,
} from "@/lib/lykos-theme";

const NAV_LINK =
  "text-[12px] tracking-[0.12em] uppercase hover:opacity-80 transition-opacity duration-300";

export default function LykosEnvironment({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname?.startsWith(path));

  return (
    <>
      {/* Fixed ambient layer — consistent depth and lighting */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.2, ease: EASE_CALM }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ fontFamily: FONT_DISPLAY }}
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{ background: BG_GRADIENT }}
        />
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
        <div className="absolute inset-0">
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
      </motion.div>

      {/* Glass nav — consistent across all pages */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION_PAGE, delay: 0.4, ease: EASE_CALM }}
        style={{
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
        <Link
          href="/"
          className="text-white font-medium tracking-tight text-[15px] hover:opacity-90 transition-opacity"
          style={{
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.92)",
          }}
        >
          LyKos
        </Link>
        <div className="flex items-center gap-6 sm:gap-8">
          <Link
            href="/intelligence"
            className={NAV_LINK}
            style={{
              color: "rgba(255,255,255," + (isActive("/intelligence") ? "0.9" : "0.5") + ")",
            }}
          >
            Intelligence
          </Link>
          <Link
            href="/security"
            className={NAV_LINK}
            style={{
              color: "rgba(255,255,255," + (isActive("/security") ? "0.9" : "0.5") + ")",
            }}
          >
            Security
          </Link>
          <Link
            href="/about"
            className={NAV_LINK}
            style={{
              color: "rgba(255,255,255," + (isActive("/about") ? "0.9" : "0.5") + ")",
            }}
          >
            About
          </Link>
          <Link
            href="/docs"
            className={NAV_LINK}
            style={{
              color: "rgba(255,255,255," + (isActive("/docs") ? "0.9" : "0.5") + ")",
            }}
          >
            Docs
          </Link>
          <Link
            href="/contact"
            className={NAV_LINK}
            style={{
              color: "rgba(255,255,255," + (isActive("/contact") ? "0.9" : "0.5") + ")",
            }}
          >
            Contact
          </Link>
          <Link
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
          </Link>
        </div>
      </motion.nav>

      {/* Page transition — seamless navigation */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION_PAGE, ease: EASE_CALM }}
        className="relative z-10 min-h-screen"
      >
        {children}
      </motion.div>
    </>
  );
}
