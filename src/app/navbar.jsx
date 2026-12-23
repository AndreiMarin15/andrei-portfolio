"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { name: "About", href: "/" },
  { name: "Work", href: "/experience" },
  { name: "Hiring", href: "/hiring" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menu, setMenu] = useState({ pathname, open: false });
  const isMobileOpen = menu.pathname === pathname && menu.open;
  if (menu.pathname !== pathname) {
    setMenu({ pathname, open: false });
  }
  const setIsMobileOpen = (open) => setMenu({ pathname, open });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-5xl px-3 sm:px-6 pt-3 sm:pt-4 lg:px-8">
        <nav
          className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 backdrop-blur-xl px-3 sm:px-5 py-2 sm:py-2.5 shadow-sm min-w-0"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" onClick={() => setIsMobileOpen(false)} className="group flex min-h-11 items-center gap-2 shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/20 group-hover:bg-primary/20 group-hover:ring-primary/40 transition-all">
              A
            </span>
            <span className="hidden min-[400px]:block text-sm font-semibold text-foreground">
              Andrei Marin
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden sm:flex items-center gap-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-2.5 md:px-3.5 text-sm font-medium rounded-full transition-colors duration-200",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-primary/10 ring-1 ring-primary/20"
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      />
                    )}
                    <span className="relative">{item.name}</span>
                  </Link>
                </li>
              );
            })}
            <li className="ml-2 pl-2 border-l border-border/60">
              <ThemeToggle />
            </li>
          </ul>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
              type="button"
              aria-controls="mobile-navigation"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                {isMobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              id="mobile-navigation"
              className="mt-2 rounded-2xl border border-border/60 bg-background/90 backdrop-blur-xl p-3 shadow-lg sm:hidden"
            >
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "flex min-h-11 items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
