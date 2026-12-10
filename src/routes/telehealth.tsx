import type { Route } from "./+types/telehealth";
import CaseHero from "@/components/shared/CaseHero";
import Contact from "@/components/shared/Contact";
import NextProject from "@/components/shared/NextProject";
import Chapters from "@/components/telehealth/Chapters";
import Cover from "@/components/telehealth/Cover";
import telehealthCaseStudy from "@/data/caseStudies/telehealth";
import { nextAfter } from "@/data/projects";
import site from "@/data/site";
import { pageMeta } from "@/lib/meta";

const { project, intro } = telehealthCaseStudy;

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: `${project.name} case study · ${site.name}`,
    description: intro,
  });

const TelehealthPage = () => {
  return (
    <>
      <CaseHero caseStudy={telehealthCaseStudy} accent="text-telehealth" />
      <Cover />
      <Chapters />
      <NextProject next={nextAfter(project)} />
      <Contact />
    </>
  );
};

export default TelehealthPage;
