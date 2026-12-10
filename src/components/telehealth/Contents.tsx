import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowDown } from "lucide-react";
import Eyebrow from "@/components/shared/Eyebrow";
import telehealthCaseStudy from "@/data/caseStudies/telehealth";
import { glide } from "@/lib/glide";
import { cn } from "@/lib/utils";

const { chapters } = telehealthCaseStudy;

// From xl it stays beside the chapters, marking the one crossing 40% down the screen
const Contents = () => {
  const [current, setCurrent] = useState(chapters[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of chapters) {
      const chapter = document.getElementById(id);
      if (chapter) observer.observe(chapter);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="In this case study"
      className="hidden xl:sticky xl:top-0 xl:block xl:w-50 xl:shrink-0 xl:self-start xl:pt-20"
    >
      <Eyebrow className="text-muted-foreground">In this case study</Eyebrow>
      <ol className="mt-4">
        {chapters.map(({ id, label }, index) => (
          <li key={id}>
            <Link
              to={`#${id}`}
              onClick={(event) => glide(event, id)}
              aria-current={current === id ? "true" : undefined}
              className={cn(
                "flex gap-3 border-l-2 py-1 pl-4 text-base leading-6 transition-colors focus-ring",
                current === id
                  ? "border-telehealth text-ink"
                  : "border-border text-muted-foreground hover:text-ink",
              )}
            >
              <span className="w-6 shrink-0 tabular-nums" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ol>
      <Link
        to="#contact"
        onClick={(event) => glide(event, "contact")}
        className="mt-6 ml-4 inline-flex items-center gap-2 font-semibold text-telehealth hover:underline focus-ring"
      >
        Get in touch
        <ArrowDown className="size-4" aria-hidden="true" />
      </Link>
    </nav>
  );
};

export default Contents;
