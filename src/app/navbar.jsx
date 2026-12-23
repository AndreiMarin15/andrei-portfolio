"use client";

import { UserRound, BriefcaseBusiness, TrendingUp, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { name: "About", href: "/", Icon: UserRound },
  { name: "Work", href: "/experience", Icon: BriefcaseBusiness },
  { name: "Impact", href: "/impact", Icon: TrendingUp },
  { name: "Contact", href: "/contact", Icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-5xl px-3 sm:px-6 pt-3 sm:pt-4 lg:px-8">
        <nav
          className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 backdrop-blur-xl px-3 sm:px-5 py-2 sm:py-2.5 shadow-sm min-w-0"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" className="group flex min-h-11 items-center gap-2 shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/20 group-hover:bg-primary/20 group-hover:ring-primary/40 transition-all">
              A
            </span>
            <span className="block text-sm font-semibold text-foreground">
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

          <div className="flex sm:hidden items-center shrink-0">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl sm:hidden">
      <ul className="grid grid-cols-4 px-2 pt-2 pb-[calc(.5rem+env(safe-area-inset-bottom))]">
        {navigation.map(({name, href, Icon}) => (
          <li key={href}>
            <Link href={href} aria-current={pathname === href ? "page" : undefined}
              className={cn("flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium transition-colors motion-safe:active:scale-95", pathname === href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground")}>
              <Icon aria-hidden="true" size={21} strokeWidth={pathname === href ? 2.2 : 1.7} />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    </>
  );
}

export default Navbar;
