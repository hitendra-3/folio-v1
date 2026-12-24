import { motion } from "motion/react";
import { useLocation } from "@tanstack/react-router";
import profile from "@/assets/profile.jpg";
import { SoundControls } from "./SoundControls";
import { SiteLink } from "./SiteLink";

export function Header() {
  const { pathname } = useLocation();
  const navItems = [
    { label: "Work", to: "/work", path: "/work" },
    { label: "Notes", to: "/thoughts", path: "/thoughts" },
    { label: "Craft", to: "/craft", path: "/craft" },
  ] as const;

  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-4 border-b border-border pb-5"
    >
      <SiteLink to="/" className="group flex items-center gap-3" aria-label="Hitendra S home">
        <span className="size-11 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
          <motion.img
            src={profile}
            alt="Illustrated portrait of Hitendra S"
            width={160}
            height={160}
            className="size-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          />
        </span>
        <span className="flex flex-col">
          <span className="font-sans text-[15px] font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
            Hitendra S
          </span>
          <span className="mt-0.5 font-sans text-xs text-muted-foreground">Software Engineer</span>
        </span>
      </SiteLink>

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-5">
          {navItems.map((item) => {
            const active = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <SiteLink
                key={item.path}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`font-sans text-[13px] transition-colors hover:text-primary ${active ? "font-semibold text-primary" : "text-muted-foreground"}`}
              >
                {item.label}
              </SiteLink>
            );
          })}
        </nav>
        <SoundControls />
      </div>
    </motion.header>
  );
}
