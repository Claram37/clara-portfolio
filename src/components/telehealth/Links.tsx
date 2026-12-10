import { ArrowUpRight } from "lucide-react";
import Button from "@/components/shared/Button";

interface LinksProps {
  links: { label: string; href: string }[];
}

// The prototypes and the Figma file, the first as the main button
const Links = ({ links }: LinksProps) => {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ label, href }, index) => (
        <li key={href}>
          <Button href={href} variant={index === 0 ? "dark" : "soft"}>
            {label}
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default Links;
