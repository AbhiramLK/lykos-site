/**
 * LyKos design system — typography, spacing, motion, and surfaces.
 * Use across all pages for a cohesive, deliberately crafted feel.
 */

export const FONT_DISPLAY =
  "ui-sans-serif, system-ui, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

/* — Typography scale — */
export const TYPO = {
  /** Page/section label (e.g. "Intelligence", "About") */
  label: {
    fontSize: "10px",
    letterSpacing: "0.24em",
    marginBottom: "2.5rem",
    color: "rgba(255,255,255,0.28)",
  },
  /** Main headline */
  h1: {
    fontSize: "clamp(1.85rem, 4.5vw, 2.75rem)",
    lineHeight: 1.22,
    letterSpacing: "-0.03em",
    textShadow: "0 1px 32px rgba(0,0,0,0.35)",
  },
  /** Slightly smaller headline (docs, contact) */
  h1Small: {
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
    textShadow: "0 1px 32px rgba(0,0,0,0.35)",
  },
  /** Body / lead paragraph */
  body: {
    fontSize: "14px",
    letterSpacing: "0.01em",
    color: "rgba(255,255,255,0.58)",
  },
  /** Slightly smaller body */
  bodySmall: {
    fontSize: "13px",
    letterSpacing: "0.01em",
    color: "rgba(255,255,255,0.55)",
  },
  /** Uppercase caption / overline */
  caption: {
    fontSize: "11px",
    letterSpacing: "0.2em",
    color: "rgba(255,255,255,0.26)",
  },
  /** Footer / micro label */
  footer: {
    fontSize: "10px",
    letterSpacing: "0.2em",
    color: "rgba(255,255,255,0.18)",
  },
  /** Teal accent for labels */
  accent: "rgba(102,252,241,0.4)",
  accentMuted: "rgba(102,252,241,0.35)",
} as const;

/* — Spacing (breathing room) — */
export const SPACE = {
  /** Page vertical padding */
  pageY: "py-24 sm:py-36",
  /** Page horizontal padding */
  pageX: "px-8 sm:px-20",
  /** Between major sections */
  section: "mt-28 sm:mt-36",
  /** Between section and next block */
  block: "mt-20 sm:mt-24",
  /** Tighter block spacing */
  blockTight: "mt-14 sm:mt-16",
  /** Large section gap */
  sectionLarge: "mt-32 sm:mt-40",
  /** Extra large (before closing panel) */
  sectionXl: "mt-36 sm:mt-44",
  /** After closing panel / before footer */
  footer: "mt-20 sm:mt-24",
} as const;

/* — Motion: slow, calm, consistent — */
export const EASE_CALM = [0.22, 0.61, 0.36, 1] as const;
/** Main content enter */
export const DURATION_SLOW = 1.8;
/** Secondary content / staggered */
export const DURATION_MED = 1.4;
/** Page transition (navigation) */
export const DURATION_PAGE = 1.2;
/** Ambient loops (grid, lights, particles) */
export const DURATION_AMBIENT = 24;
export const DURATION_AMBIENT_SECONDARY = 26;
export const DURATION_AMBIENT_GRID = 22;
/** Stagger delays */
export const DELAY_INITIAL = 0.28;
export const DELAY_STAGGER = 0.5;
export const DELAY_LATE = 0.7;

/* — Surfaces — */
export const GLASS_PANEL = {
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

export const FRAGMENT_STYLE = (depth: "front" | "mid" | "back") => ({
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

/** Background gradient — same on every page */
export const BG_GRADIENT =
  "linear-gradient(180deg, #050505 0%, #080808 45%, #0a0a0a 100%)";
