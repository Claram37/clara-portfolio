import Eyebrow from "@/components/shared/Eyebrow";
import type { Patient, TelehealthScreen } from "@/data/projects/types";
import { cn } from "@/lib/utils";
import Screens from "./Screens";

interface MeetProps {
  patients: Patient[];
  screens: TelehealthScreen[]; // before, at and during the call
}

// From md, both patients' journeys curve in to the call in the middle
const Meet = ({ patients, screens }: MeetProps) => {
  return (
    <div>
      <div className="hidden md:block">
        <Eyebrow className="text-center text-telehealth">
          Where the two journeys meet
        </Eyebrow>
        <div className="mt-4 grid grid-cols-3 gap-x-8">
          {patients.map(({ name, card }, index) => (
            <span
              key={name}
              className={cn(
                "justify-self-center rounded-full px-4 py-1 font-display font-semibold",
                card,
                index > 0 && "col-start-3",
              )}
            >
              {name}
            </span>
          ))}
        </div>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-20 w-full text-telehealth-line"
        >
          <path
            d="M15.5 0 C15.5 60 50 40 50 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M84.5 0 C84.5 60 50 40 50 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="md:mt-6">
        <Screens screens={screens} />
      </div>
    </div>
  );
};

export default Meet;
