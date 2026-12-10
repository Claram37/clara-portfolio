import type { TelehealthScreen } from "@/data/projects/types";
import { cn } from "@/lib/utils";
import Screen from "./Screen";

interface ScreensProps {
  screens: TelehealthScreen[];
  stage?: string; // a colour behind them
}

// Two to a row on phones, the last of an odd number centred under them
const grids: Record<number, string> = {
  3: "md:grid-cols-3",
  4: "lg:grid-cols-4",
};

const Screens = ({ screens, stage }: ScreensProps) => {
  return (
    <div className={cn(stage && "rounded-card px-6 py-10 md:px-10", stage)}>
      <div
        className={cn(
          "grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8",
          grids[screens.length],
        )}
      >
        {screens.map((screen) => (
          <Screen
            key={screen.src}
            {...screen}
            className="max-w-60 justify-self-center max-md:last:odd:col-span-2 max-md:last:odd:w-1/2"
          />
        ))}
      </div>
    </div>
  );
};

export default Screens;
