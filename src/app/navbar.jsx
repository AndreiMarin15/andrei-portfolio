"use client";

import { UserRound, BriefcaseBusiness, TrendingUp, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { Monogram } from "@/components/Monogram";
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
      "relative flex items-center justify-center font-medium transition-colors duration-150",
      mobile ? "min-h-[58px] flex-col gap-1 px-1 text-xs" : "min-h-14 px-2 lg:px-3 text-sm",
      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    )}>
      {active && <motion.span aria-hidden="true" layoutId={mobile ? "mobile-nav-line" : "desktop-nav-line"} initial={false}
        className={cn("absolute h-0.5 bg-primary",mobile ? "top-0 inset-x-[28%]" : "bottom-0 inset-x-2")}
        transition={reduceMotion ? {duration:0} : {type:"spring",stiffness:420,damping:38}} />}
      {mobile && <Icon aria-hidden="true" size={20} strokeWidth={active ? 2 : 1.65} />}
      <span>{name}</span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  return (
    <>
      <header className="site-header">
        <nav className="portfolio-shell flex min-h-16 items-center justify-between gap-3" aria-label="Main navigation">
          <Link href="/" className="brand-link inline-flex min-h-11 items-center gap-2 shrink-0">
            <Monogram className="w-7 h-[21px] text-primary" /> <span className="brand-name">Andrei Marin</span>
          </Link>
          <ul className="hidden sm:flex items-center gap-3">
            {navigation.map(item => <li key={item.href}><NavLink item={item} active={pathname===item.href||(item.href==="/experience"&&pathname.startsWith("/projects/"))} reduceMotion={reduceMotion}/></li>)}
          </ul>
          <ThemeToggle />
        </nav>
      </header>
      <nav aria-label="Mobile navigation" className="mobile-site-nav sm:hidden">
        <ul className="grid grid-cols-4 portfolio-shell">
          {navigation.map(item => <li key={item.href} className="min-w-0"><NavLink item={item} active={pathname===item.href||(item.href==="/experience"&&pathname.startsWith("/projects/"))} mobile reduceMotion={reduceMotion}/></li>)}
        </ul>
      </nav>
    </>
  );
}
export default Navbar;
