import Eyebrow from "@/components/shared/Eyebrow";
import type { TelehealthRows } from "@/data/projects/types";

// Ruled rows: a number and a name beside each line of text
const Rows = ({ label, items }: TelehealthRows) => {
  return (
    <div className="mt-12">
      {label && (
        <Eyebrow className="mb-4 text-muted-foreground">{label}</Eyebrow>
      )}
      <dl className="border-b">
        {items.map(({ name, text }, index) => (
          <div
            key={name}
            className="flex flex-col gap-2 border-t py-5 md:flex-row md:gap-8"
          >
            <dt className="flex gap-4 font-display font-semibold md:w-64 md:shrink-0">
              <span className="w-6 shrink-0 text-telehealth" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {name}
            </dt>
            <dd className="text-body text-ink-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default Rows;
