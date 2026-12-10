import Eyebrow from "@/components/shared/Eyebrow";
import type { Patient } from "@/data/projects/types";
import { cn } from "@/lib/utils";

interface PatientsProps {
  patients: Patient[];
}

const Patients = ({ patients }: PatientsProps) => {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {patients.map(({ name, tag, card, about, text, goal }) => (
        <li
          key={name}
          className={cn("flex flex-col gap-4 rounded-card p-6 md:p-8", card)}
        >
          <span className="self-start rounded-full bg-paper px-3 py-1 text-xs font-semibold">
            {tag}
          </span>
          <h3 className="text-title">{name}</h3>
          <p className="text-base text-ink-soft">{about}</p>
          <p className="text-body text-ink-muted">{text}</p>
          <div className="mt-auto flex flex-col gap-2 border-t border-ink/10 pt-4">
            <Eyebrow className="text-muted-foreground">Goal</Eyebrow>
            <p className="font-display text-xl font-semibold">{goal}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Patients;
