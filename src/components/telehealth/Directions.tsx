import type { Direction } from "@/data/projects/types";
import { cn } from "@/lib/utils";

interface DirectionsProps {
  directions: Direction[];
}

// Each direction's two screens on a grey stage, its letter and title, and what became of it
const Directions = ({ directions }: DirectionsProps) => {
  return (
    <ol className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {directions.map(({ title, verdict, kept, text, screens }, index) => (
        <li key={title} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 items-start gap-4 rounded-card bg-surface p-6">
            {screens.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="aspect-391/801 w-full object-contain object-top"
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
            <h3 className="text-xl font-semibold">
              <span className="text-telehealth">
                {String.fromCharCode(65 + index)}
              </span>{" "}
              {title}
            </h3>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                kept
                  ? "bg-telehealth-tint text-telehealth"
                  : "bg-surface-strong text-ink-muted",
              )}
            >
              {verdict}
            </span>
          </div>
          <p className="text-body text-ink-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
};

export default Directions;
