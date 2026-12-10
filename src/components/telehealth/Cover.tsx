import telehealth from "@/data/projects/telehealth";
import { cn } from "@/lib/utils";

const { theme, visual } = telehealth;

// Its stage from My best work, as the page's cover
const Cover = () => {
  return (
    <div className="px-page">
      <div
        className={cn(
          "relative mx-auto aspect-1248/640 max-w-content overflow-hidden rounded-card",
          theme.stage,
        )}
      >
        {visual}
      </div>
    </div>
  );
};

export default Cover;
