import React from "react";

interface CaseStudyProps {
  children: React.ReactNode;
}

export const CaseStudy: React.FC<CaseStudyProps> = ({ children }) => {
  return (
    <div
      className="
        w-full max-w-4xl
        bg-white
        shadow-2xl
        rounded-2xl
        p-10
        overflow-auto
        prose
        prose-lg
        prose-headings:font-bold prose-headings:text-gray-800
        prose-p:text-gray-700
        prose-a:text-blue-600 hover:prose-a:underline
        prose-img:rounded-xl prose-img:shadow-md
        transition-all duration-300
      "
    >
      {children}
    </div>
  );
};
