import React from "react";

interface SectionHeadingProps {
  act?: string; // e.g. "ACT I", "LEVEL 3"
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  act,
  title,
  subtitle,
  centered = false,
  className = "",
  id,
}) => {
  return (
    <div
      id={id}
      className={`flex flex-col mb-12 md:mb-16 select-none ${
        centered ? "items-center text-center max-w-2xl mx-auto" : "items-start text-left max-w-3xl"
      } ${className}`}
    >
      {act && (
        <span className="inline-flex items-center px-4 py-1.5 border border-[#ff003c]/40 rounded bg-[#170404]/80 text-[10px] font-bold tracking-[0.25em] text-[#ff003c] font-epic mb-4 text-neon-glow-red uppercase">
          {act}
        </span>
      )}
      
      <div className="relative">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-[0.1em] text-white leading-tight uppercase font-epic text-neon-glow-red">
          {title}
        </h2>
      </div>

      {/* Medieval sword slash divider line */}
      <div className={`mt-4 h-[2px] w-24 relative bg-gradient-to-r from-[#ff003c] to-[#9d00ff] ${centered ? "mx-auto" : ""}`}>
        <div className="absolute top-[-2px] right-[-2px] w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#ffffff]" />
      </div>

      {subtitle && (
        <p className="mt-5 text-sm md:text-base text-gray-400 leading-relaxed font-normal tracking-[0.05em] uppercase font-epic">
          {subtitle}
        </p>
      )}
    </div>
  );
};
export default SectionHeading;
