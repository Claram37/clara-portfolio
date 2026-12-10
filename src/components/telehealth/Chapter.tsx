import { useId } from "react";
import Eyebrow from "@/components/shared/Eyebrow";
import type { TelehealthChapter } from "@/data/projects/types";
import Columns from "./Columns";
import Rows from "./Rows";

interface ChapterProps extends TelehealthChapter {
  number: number;
}

const Chapter = ({
  number,
  id,
  icon: Icon,
  title,
  before,
  body,
  quote,
  content,
  rows,
  columns,
}: ChapterProps) => {
  const headingId = useId();

  return (
    <>
      {before && (
        <Eyebrow className="border-t py-8 text-telehealth">{before}</Eyebrow>
      )}
      <section
        id={id}
        aria-labelledby={headingId}
        className="border-t py-16 first:border-t-0 lg:py-20"
      >
        <p
          className="font-display text-base font-semibold text-telehealth"
          aria-hidden="true"
        >
          {String(number).padStart(2, "0")}
        </p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center">
          <Icon
            className="size-8 shrink-0 text-telehealth"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h2 id={headingId} className="text-section text-balance">
            {title}
          </h2>
        </div>

        {body && (
          <div className="mt-6 flex max-w-170 flex-col gap-4 text-body text-ink-muted lg:text-body-lg">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {quote && (
          <p className="mt-10 max-w-200 border-l-4 border-telehealth pl-6 font-display text-feature leading-snug text-pretty">
            {quote}
          </p>
        )}
        {content && <div className="mt-10">{content}</div>}
        {rows && <Rows {...rows} />}
        {columns && <Columns {...columns} />}
      </section>
    </>
  );
};

export default Chapter;
