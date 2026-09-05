"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/siteContent";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [q, setQ] = useState<string>("");

  const router = useRouter();

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 12);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!q.trim()) return;

    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong shadow-[0_8px_30px_rgba(0,0,0,0.25)] border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" data-testid="logo-link" className="flex items-center gap-2 shrink-0 group">
          <div className="relative w-8 h-8 rounded-xl bg-neon-gradient flex items-center justify-center shadow-[0_0_20px_rgba(255,79,216,0.4)] group-hover:scale-110 transition-transform">
            <Image
              src="/logo/logo-header.png"
              alt="BiosStyle — Instagram Bios, Captions & DP Logo"
              width={32}
              height={32}
              priority
            />
          </div>

          <span className="font-display font-extrabold text-xl tracking-tight text-foreground">
            bios<span className="text-gradient-neon">style</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-auto">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="px-3 py-2 rounded-full text-sm text-foreground/75 hover:text-foreground hover:bg-foreground/5 transition-colors font-medium"
            >
              {l.label}
            </Link>
          ))}

          <div className="ml-3 pl-3 border-l border-border">
            <ThemeSwitcher />
          </div>
        </nav>

        {/* Mobile menu toggle & quick theme switcher */}
        <div className="lg:hidden ml-auto flex items-center gap-2">
          <ThemeSwitcher />

          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-foreground/10 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden glass-strong border-t border-border"
          >
            <div className="px-4 py-5 space-y-4">
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-2 glass rounded-full px-4 py-2"
              >
                <Search className="w-4 h-4 text-muted-foreground" />

                <input
                  data-testid="mobile-search-input"
                  type="text"
                  value={q}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value)}
                  placeholder="Search bios, captions..."
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground text-foreground"
                />
              </form>

              <div className="grid grid-cols-3 gap-2">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="text-center text-sm py-3 rounded-xl glass hover:border-primary/40 transition-colors text-foreground"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Dedicated Theme Palette Picker */}
              <div className="pt-2 border-t border-border">
                <ThemeSwitcher variant="mobile" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
