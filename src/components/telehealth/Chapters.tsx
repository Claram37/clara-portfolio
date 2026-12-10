import telehealthCaseStudy from "@/data/caseStudies/telehealth";
import Chapter from "./Chapter";
import Contents from "./Contents";

const { chapters } = telehealthCaseStudy;

const Chapters = () => {
  return (
    <div className="px-page pb-24 lg:pb-32">
      <div className="mx-auto flex max-w-content gap-16">
        <Contents />
        <div className="min-w-0 flex-1">
          {chapters.map((chapter, index) => (
            <Chapter key={chapter.id} {...chapter} number={index + 1} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Chapters;
