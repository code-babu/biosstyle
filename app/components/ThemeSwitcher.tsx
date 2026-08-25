"use client";

import * as React from "react";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Droplets, Leaf, Palette, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ThemeOption {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  colors: {
    bg: string;
    accent: string;
    border: string;
  };
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "ocean",
    name: "Midnight Ocean",
    subtitle: "Deep Indigo & Cyber Cyan",
    icon: Droplets,
    colors: {
      bg: "#0a1128",
      accent: "#06b6d4",
      border: "#1e293b",
    },
  },
  {
    id: "dark",
    name: "Cyber Noir",
    subtitle: "OLED Dark & Neon Glow",
    icon: Moon,
    colors: {
      bg: "#09090b",
      accent: "#ff4fd8",
      border: "#27272a",
    },
  },
  {
    id: "emerald",
    name: "Aurora Sage",
    subtitle: "Luxury Forest & Mint",
    icon: Leaf,
    colors: {
      bg: "#051f18",
      accent: "#10b981",
      border: "#064e3b",
    },
  },
];

interface ThemeSwitcherProps {
  variant?: "dropdown" | "compact" | "mobile";
  className?: string;
}

const emptySubscribe = () => () => {};

export default function ThemeSwitcher({
  variant = "dropdown",
  className = "",
}: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!mounted) {
    return (
      <div
        className={`h-9 w-9 rounded-full bg-zinc-800/40 animate-pulse ${className}`}
        aria-hidden="true"
      />
    );
  }

  const currentTheme = THEME_OPTIONS.find((t) => t.id === theme) || THEME_OPTIONS[0];
  const CurrentIcon = currentTheme.icon;

  // Mobile Grid View
  if (variant === "mobile") {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">
          <Palette className="w-3.5 h-3.5 text-primary" />
          <span>Select Theme</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {THEME_OPTIONS.map((t) => {
            const Icon = t.icon;
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-primary/15 border-primary shadow-sm ring-1 ring-primary/40"
                    : "bg-card/60 border-border hover:bg-card hover:border-border/80"
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 shadow-xs"
                  style={{
                    backgroundColor: t.colors.bg,
                    border: `2px solid ${t.colors.accent}`,
                  }}
                >
                  <Icon className="w-2.5 h-2.5" style={{ color: t.colors.accent }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-foreground truncate flex items-center gap-1">
                    {t.name}
                    {isSelected && <Check className="w-3 h-3 text-primary ml-auto" />}
                  </div>
                  <div className="text-[10px] text-muted-foreground truncate">
                    {t.subtitle.split("&")[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Compact Switcher (e.g. Pill Row)
  if (variant === "compact") {
    return (
      <div
        className={`inline-flex items-center gap-1 p-1 rounded-full bg-card/80 border border-border backdrop-blur-md ${className}`}
      >
        {THEME_OPTIONS.map((t) => {
          const isSelected = theme === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              title={`${t.name} (${t.subtitle})`}
              className={`relative p-1.5 rounded-full transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-sm scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
              aria-label={`Switch to ${t.name} theme`}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          );
        })}
      </div>
    );
  }

  // Default Dropdown View
  return (
    <div className={`relative ${className}`} ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-card/80 hover:bg-card border border-border/80 hover:border-primary/40 backdrop-blur-md text-foreground transition-all shadow-xs group"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Change color theme"
      >
        <div
          className="w-3.5 h-3.5 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
          style={{
            backgroundColor: currentTheme.colors.bg,
            border: `1.5px solid ${currentTheme.colors.accent}`,
          }}
        >
          <div
            className="w-1 h-1 rounded-full"
            style={{ backgroundColor: currentTheme.colors.accent }}
          />
        </div>
        <span className="hidden sm:inline-block font-semibold tracking-tight">
          {currentTheme.name}
        </span>
        <CurrentIcon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-64 p-2 rounded-2xl bg-card/95 border border-border shadow-2xl backdrop-blur-xl z-50 overflow-hidden"
          >
            <div className="px-2.5 py-1.5 mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-primary" />
                Color Theme
              </span>
              <span className="text-[10px] lowercase font-normal opacity-75">3 dark styles</span>
            </div>

            <div className="space-y-1">
              {THEME_OPTIONS.map((t) => {
                const Icon = t.icon;
                const isSelected = theme === t.id;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTheme(t.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 text-primary border border-primary/30 shadow-xs"
                        : "text-foreground/80 hover:text-foreground hover:bg-muted/60 border border-transparent"
                    }`}
                  >
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-xs transition-transform group-hover:scale-105"
                      style={{
                        backgroundColor: t.colors.bg,
                        border: `2px solid ${t.colors.accent}`,
                      }}
                    >
                      <Icon className="w-3 h-3" style={{ color: t.colors.accent }} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-foreground flex items-center justify-between">
                        <span>{t.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-primary" />}
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">{t.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
