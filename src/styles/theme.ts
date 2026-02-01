/**
 * AgentMates Design System Theme
 * Matrix Green color palette and design tokens
 */

export const theme = {
  colors: {
    // Brand colors
    brand: {
      primary: "#22c55e", // Matrix green
      secondary: "#06b6d4", // Neon cyan
      accent: "#10b981", // Emerald
      muted: "#059669", // Darker green
    },

    // Background colors
    surface: {
      base: "#000000", // True black
      default: "#0a0a0a", // Dark gray
      elevated: "#111111", // Slightly lighter
      overlay: "#1a1a1a", // Cards, modals
    },

    // Semantic colors
    semantic: {
      success: "#22c55e",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#06b6d4",
    },

    // Text colors
    foreground: {
      default: "#ffffff",
      muted: "#a1a1aa",
      subtle: "#71717a",
    },
  },

  // Spacing scale (in pixels)
  spacing: {
    0: "0",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
    10: "40px",
    12: "48px",
    16: "64px",
    20: "80px",
    24: "96px",
  },

  // Border radius
  borderRadius: {
    none: "0",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    "2xl": "24px",
    full: "9999px",
  },

  // Font sizes
  fontSize: {
    xs: "12px",
    sm: "14px",
    base: "16px",
    lg: "18px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "30px",
    "4xl": "36px",
    "5xl": "48px",
  },

  // Font weights
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },

  // Shadows
  shadows: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.5)",
    md: "0 4px 6px rgba(0, 0, 0, 0.5)",
    lg: "0 10px 15px rgba(0, 0, 0, 0.5)",
    glow: "0 0 10px rgba(34, 197, 94, 0.3)",
    glowLg: "0 0 20px rgba(34, 197, 94, 0.4)",
  },

  // Transitions
  transitions: {
    fast: "150ms ease",
    normal: "200ms ease",
    slow: "300ms ease",
  },

  // Z-index scale
  zIndex: {
    base: 0,
    dropdown: 100,
    sticky: 200,
    modal: 300,
    popover: 400,
    tooltip: 500,
  },
} as const;

export type Theme = typeof theme;
