import Phone from "@/components/mockups/Phone";
import type { TelehealthScreen } from "@/data/projects/types";
import { cn } from "@/lib/utils";

interface ScreenProps extends TelehealthScreen {
  className?: string; // its width and place in the grid
}

// A phone, with its title and caption under it
const Screen = ({ src, alt, title, caption, className }: ScreenProps) => {
  return (
    <figure
      className={cn("flex w-full flex-col items-center gap-4", className)}
    >
      <Phone src={src} alt={alt} className="w-full" />
      {(title || caption) && (
        <figcaption className="flex flex-col gap-1 text-center">
          {title && <span className="font-display font-semibold">{title}</span>}
          {caption && (
            <span className="text-base text-ink-muted">{caption}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
};

export default Screen;
