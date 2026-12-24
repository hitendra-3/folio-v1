import { useEffect, useState } from "react";

export function Footer() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    tick();
    const interval = setInterval(tick, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-sans text-xs text-muted-foreground">
      <span>© {new Date().getFullYear()} Hitendra S</span>
      <span className="flex items-center gap-2 tabular-nums">
        <span>Bengaluru</span>
        <span aria-hidden="true">·</span>
        <span>{time ? `${time} IST` : "IST"}</span>
      </span>
    </footer>
  );
}
