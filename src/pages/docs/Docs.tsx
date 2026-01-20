import { useState } from "react";
import { CaseStudy } from "../../components/CaseStudy";
import CaseStudyNav from "../../components/CaseStudyNav";
import Navbar from "../../components/Navbar";
import overview1 from "../../docs/Overview/overview.md?raw";
import techstack from "../../docs/TechStacks/techstacks.md?raw";
import problem from "../../docs/Problem/problems.md?raw";
import arch from "../../docs/Architure/archtiecture.md?raw"
import aws from "../../docs/AWS/aws.md?raw"

const sections = [overview1, problem, techstack,arch,aws];

const Docs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () =>
    setCurrentIndex((i) => Math.min(i + 1, sections.length - 1));
  const handlePrev = () => setCurrentIndex((i) => Math.max(i - 1, 0));

  return (
    <>
      <Navbar />
      <div className=" pt-8  mt-12 flex flex-col items-center min-h-screen bg-linear-to-b from-gray-100 to-gray-50 py-12 px-4">
        <CaseStudy content={sections[currentIndex]} />
        <CaseStudyNav
          onPrev={handlePrev}
          onNext={handleNext}
          disablePrev={currentIndex === 0}
          disableNext={currentIndex === sections.length - 1}
        />
      </div>
    </>
  );
};

export default Docs;
