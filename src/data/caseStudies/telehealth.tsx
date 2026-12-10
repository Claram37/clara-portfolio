import telehealth from "@/data/projects/telehealth";
import type { CaseStudyIntro } from "@/data/projects/types";

const telehealthCaseStudy: CaseStudyIntro = {
  project: telehealth,
  intro:
    "A telehealth service for adults over 60 in Kenya. First-time and returning patients start in different places, and both end up answering the same call from their doctor.",
  details: [
    { label: "Role", value: "Product Designer" },
    { label: "Type", value: telehealth.kind },
    { label: "Platform", value: "Mobile app" },
    { label: "For", value: "Adults 60+ in Kenya" },
    { label: "Year", value: "2026" },
  ],
};

export default telehealthCaseStudy;
