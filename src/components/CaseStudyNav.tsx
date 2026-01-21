import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}

const CaseStudyNav: React.FC<Props> = ({
  onPrev,
  onNext,
  currentIndex,
  total,
}) => {
  const disablePrev = currentIndex === 0;
  const disableNext = currentIndex === total - 1;
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      {/* Buttons */}
      <div className="flex justify-between items-center mb-3">
        <button
          onClick={onPrev}
          disabled={disablePrev}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg shadow font-medium transition-all duration-200
            ${
              disablePrev
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
          `}
          aria-label="Previous Section"
        >
          <FaArrowLeft />
          Previous
        </button>

        <button
          onClick={onNext}
          disabled={disableNext}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg shadow font-medium transition-all duration-200
            ${
              disableNext
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
          `}
          aria-label="Next Section"
        >
          Next
          <FaArrowRight />
        </button>
      </div>

      {/* Pagination Info */}
      <div className="text-center text-gray-700 font-medium mb-2">
        {currentIndex + 1} of {total}
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-2 bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default CaseStudyNav;
