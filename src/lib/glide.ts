import type { MouseEvent } from "react";

// A section on this page glides into view (jumps for reduced motion). Otherwise the link goes where it points
export const glide = (
  event: MouseEvent<HTMLAnchorElement>,
  section: string,
) => {
  const target = document.getElementById(section);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
};
