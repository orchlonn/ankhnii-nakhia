import { Pause, Play } from "lucide-react";

/** Stops a row that moves by itself, and sets it going again. */
export default function PauseButton({
  paused,
  onToggle,
  pauseLabel,
  playLabel,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  pauseLabel: string;
  playLabel: string;
  className?: string;
}) {
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? playLabel : pauseLabel}
      className={`grid cursor-pointer place-items-center rounded-full text-deep ring-[1.5px] ring-line transition-colors duration-200 ring-inset hover:bg-mist motion-reduce:hidden ${className}`}
    >
      <Icon aria-hidden className="size-4.5" />
    </button>
  );
}
