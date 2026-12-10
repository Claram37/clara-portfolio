import Eyebrow from "@/components/shared/Eyebrow";
import type { TelehealthColumns } from "@/data/projects/types";
import { cn } from "@/lib/utils";

// Three side by side from lg, two or four in pairs from md
const grids: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "md:grid-cols-2",
};

const Columns = ({ label, items }: TelehealthColumns) => {
  return (
    <div className="mt-12">
      {label && (
        <Eyebrow className="mb-4 text-muted-foreground">{label}</Eyebrow>
      )}
      <div className={cn("grid gap-x-8 gap-y-10", grids[items.length])}>
        {items.map(({ title, text, note }) => (
          <div key={title} className="flex flex-col gap-3 border-t pt-6">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-body text-ink-muted">{text}</p>
            {note && (
              <p className="text-body text-telehealth">{note}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Columns;
