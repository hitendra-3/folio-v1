import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollLoader } from "./ScrollLoader";

export type PageShellProps = {
  children: ReactNode;
  scrollLabel?: string;
  showScrollLoader?: boolean;
};

export function PageShell({ children, scrollLabel, showScrollLoader = false }: PageShellProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-5 py-8 text-foreground sm:gap-16 sm:px-8 sm:py-12 lg:py-16"
      >
        <Header />
        <main className="flex w-full flex-col gap-16 sm:gap-20">{children}</main>
        <Footer />
      </motion.div>
      {showScrollLoader && <ScrollLoader label={scrollLabel ?? "Hitendra S"} />}
    </>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-sans text-lg font-semibold tracking-tight text-foreground sm:text-xl">
      {children}
    </h2>
  );
}
