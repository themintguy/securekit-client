import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Navbar from "../../components/Navbar";
import CaseStudyNav from "../../components/CaseStudyNav";
import { CaseStudy } from "../../components/CaseStudy";

import Overview from "../../docs/Overview/overview.mdx";
import Problem from "../../docs/Problem/problems.mdx";
import Techstack from "../../docs/TechStacks/techstacks.mdx";
import Architecture from "../../docs/Architure/archtiecture.mdx";
import AWS from "../../docs/AWS/aws.mdx";
import modules from "../../docs/Modules/modules.mdx";
import challenges from "../../docs/Challenges/challenge.mdx"
import improvements from "../../docs/Improvements/improvements.mdx"
import outcomes from "../../docs/Outcomes/outcomes.mdx";
import conclusion from "../../docs/Conclusion/conclusion.mdx";

const sections = [Overview, Problem, Techstack, Architecture, AWS,modules,challenges ,improvements,outcomes,conclusion];

const Docs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const CurrentSection = sections[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((i) => Math.max(i - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    setCurrentIndex((i) => Math.min(i + 1, sections.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <div className="pt-8 mt-12 min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 px-4 flex flex-col items-center">
        {/* Animated MDX Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center"
          >
            <CaseStudy>
              <CurrentSection />
            </CaseStudy>
          </motion.div>
        </AnimatePresence>

        {/* Navigation with pagination & progress */}
        <CaseStudyNav
          onPrev={handlePrev}
          onNext={handleNext}
          currentIndex={currentIndex}
          total={sections.length}
        />
      </div>
    </>
  );
};

export default Docs;
