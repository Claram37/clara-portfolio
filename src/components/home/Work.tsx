import { useId, useState } from "react";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import projects from "@/data/projects";
import ProjectTab from "./ProjectTab";
import SectionHead from "@/components/shared/SectionHead";

const Work = () => {
  const headingId = useId();
  const [active, setActive] = useState(0);

  return (
    <section
      id="work"
      aria-labelledby={headingId}
      className="px-page pt-30 lg:pt-28 2xl:pt-35"
    >
      <div className="mx-auto max-w-content">
        <SectionHead id={headingId} title="My best work">
          Four projects: the problem, the decisions behind each design, and
          what changed.
        </SectionHead>
        <Tabs
          value={active}
          onValueChange={(value) => setActive(value)}
          className="group/tabs mt-12"
        >
          <TabsList className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, index) => (
              <ProjectTab
                key={project.name}
                project={project}
                index={index}
                onFilled={() => setActive((index + 1) % projects.length)}
              />
            ))}
          </TabsList>

          <div
            className={cn(
              "mt-4 overflow-hidden rounded-card",
              projects[active].theme.stage,
            )}
          >
            {projects.map((project, index) => (
              <TabsContent
                key={project.name}
                value={index}
                keepMounted
                className="relative grid animate-in duration-500 fade-in motion-reduce:animate-none"
              >
                <div className="relative aspect-1248/640 overflow-hidden xl:col-start-1 xl:row-start-1">
                  {project.visual}
                </div>
                <div className="flex flex-col items-start gap-4 p-6 md:p-8 xl:z-10 xl:col-start-1 xl:row-start-1 xl:mr-14 xl:mb-14 xl:max-w-105 xl:self-end xl:justify-self-end xl:p-0">
                  <p
                    className={cn(
                      "font-display text-feature text-balance xl:text-wrap",
                      project.theme.caption,
                    )}
                  >
                    {project.caption}
                  </p>
                  <Link
                    to={project.caseStudy}
                    className={cn(
                      "inline-flex items-center gap-2 text-base font-bold transition-opacity after:absolute after:inset-0 hover:opacity-80",
                      project.theme.link,
                    )}
                  >
                    View case study
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Work;
