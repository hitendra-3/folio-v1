import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/lib/sound";

export function SoundControls() {
  const { enabled, setEnabled, play, musicPlaying, toggleMusic } = useSound();

  return (
    <div
      role="group"
      aria-label="Audio controls"
      className="flex h-9 shrink-0 items-center gap-1 rounded-full border border-border bg-background px-1"
    >
      <button
        type="button"
        aria-label={enabled ? "Mute interface sound" : "Enable interface sound"}
        aria-pressed={enabled}
        onClick={() => {
          if (enabled) play("click");
          setEnabled(!enabled);
        }}
        onMouseEnter={() => play("hover")}
        className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {enabled ? (
          <Volume2 className="size-4" aria-hidden="true" />
        ) : (
          <VolumeX className="size-4" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {enabled && (
          <motion.button
            type="button"
            aria-label={musicPlaying ? "Pause ambience" : "Play ambience"}
            aria-pressed={musicPlaying}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => {
              play("click");
              toggleMusic();
            }}
            onMouseEnter={() => play("hover")}
            className="flex h-7 items-center gap-1.5 overflow-hidden rounded-full px-2 text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {musicPlaying ? (
              <Pause className="size-3.5" aria-hidden="true" />
            ) : (
              <Play className="size-3.5" aria-hidden="true" />
            )}
            <span className="flex h-3.5 items-center gap-[2px]" aria-hidden="true">
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className="block w-0.5 rounded-full bg-current"
                  style={{
                    height: "4px",
                    animation: musicPlaying
                      ? `wave-bar ${0.5 + bar * 0.13}s ease-in-out ${bar * 0.08}s infinite alternate`
                      : "none",
                  }}
                />
              ))}
            </span>
            <span className="whitespace-nowrap pr-1 font-sans text-xs">Ambience</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
