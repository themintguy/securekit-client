import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
}

const NavigationButtons: React.FC<Props> = ({
  onPrev,
  onNext,
  disablePrev = false,
  disableNext = false,
}) => {
  return (
    <div className="flex justify-between mt-8 w-full max-w-md mx-auto">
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
  );
};

export default NavigationButtons;
