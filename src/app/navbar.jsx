"use client";

import { UserRound, BriefcaseBusiness, TrendingUp, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { name: "About", href: "/", Icon: UserRound },
  { name: "Work", href: "/experience", Icon: BriefcaseBusiness },
  { name: "Impact", href: "/impact", Icon: TrendingUp },
  { name: "Contact", href: "/contact", Icon: Mail },
];

function NavLink({ item, active, mobile, reduceMotion }) {
  const {name, href, Icon} = item;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn(
      "relative isolate flex items-center justify-center rounded-full font-medium transition-colors duration-150 motion-safe:active:scale-[.97]",
      mobile ? "min-h-[54px] flex-col gap-0.5 px-1 text-[11px]" : "min-h-11 gap-1.5 px-3 lg:px-4 text-sm",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}>
      {active && <motion.span aria-hidden="true" layoutId={mobile ? "mobile-glass-selection" : "desktop-glass-selection"} initial={false} className="glass-selection absolute inset-0 rounded-full -z-10" transition={reduceMotion ? {duration: 0} : {type: "spring", stiffness: 440, damping: 35}} />}
      {mobile && <Icon aria-hidden="true" size={21} strokeWidth={active ? 2.2 : 1.7} />}
      <span>{name}</span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-5xl px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
          <nav className="glass-surface flex items-center justify-between rounded-[26px] px-3 sm:px-5 py-2 sm:py-2.5 min-w-0" aria-label="Main navigation">
            <Link href="/" className="group flex min-h-11 items-center gap-2.5 shrink-0 rounded-full">
              <span className="glass-selection flex size-8 items-center justify-center rounded-full text-xs font-bold text-primary">A</span>
              <span className="block text-sm font-semibold tracking-tight text-foreground">Andrei Marin</span>
            </Link>
            <ul className="hidden sm:flex items-center gap-1">
              {navigation.map((item) => <li key={item.href}><NavLink item={item} active={pathname === item.href} reduceMotion={reduceMotion} /></li>)}
              <li className="ml-2 pl-2 border-l border-border/70"><ThemeToggle /></li>
            </ul>
            <div className="flex sm:hidden items-center shrink-0"><ThemeToggle /></div>
          </nav>
        </div>
      </header>
      <nav aria-label="Mobile navigation" className="glass-surface fixed inset-x-3 bottom-[calc(.625rem+env(safe-area-inset-bottom))] z-40 rounded-[30px] sm:hidden">
        <ul className="grid grid-cols-4 gap-1 p-1.5">
          {navigation.map((item) => <li key={item.href} className="min-w-0"><NavLink item={item} active={pathname === item.href} mobile reduceMotion={reduceMotion} /></li>)}
        </ul>
      </nav>
    </>
  );
}
export default Navbar;
