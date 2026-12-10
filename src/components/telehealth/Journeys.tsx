import type { JourneyStep, Patient } from "@/data/projects/types";
import { cn } from "@/lib/utils";
import Screen from "./Screen";

interface JourneysProps {
  patients: Patient[];
  steps: JourneyStep[];
}

// From md, Grace's screens on the left and David's on the right, either side of a rail of numbered steps
const Journeys = ({ patients, steps }: JourneysProps) => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-2 gap-x-4 md:grid-cols-[1fr_auto_1fr] md:gap-x-8">
        {patients.map(({ name, tag, card }, index) => (
          <p
            key={name}
            className={cn(
              "flex flex-col items-center rounded-card px-4 py-3 text-center",
              card,
              index > 0 && "md:col-start-3",
            )}
          >
            <span className="font-display font-semibold">{name}</span>
            <span className="text-base text-ink-muted">{tag}</span>
          </p>
        ))}
        <span className="hidden md:col-start-2 md:row-start-1 md:block md:w-24" />
      </div>

      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 hidden border-l-2 border-telehealth-line md:block"
        />
        <ol className="relative flex flex-col gap-12">
          {steps.map(({ name, screens }, index) => (
            <li
              key={name}
              className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-[1fr_auto_1fr] md:gap-x-8"
            >
              <p className="col-span-2 flex items-center justify-center gap-3 md:col-span-1 md:col-start-2 md:row-start-1 md:w-24 md:flex-col md:self-center md:bg-paper md:py-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-telehealth font-display font-semibold text-paper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-semibold">{name}</span>
              </p>
              {screens.map((screen, side) => (
                <Screen
                  key={screen.src}
                  {...screen}
                  className={cn(
                    "max-w-52 justify-self-center md:row-start-1",
                    side === 0 ? "md:col-start-1" : "md:col-start-3",
                  )}
                />
              ))}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Journeys;
