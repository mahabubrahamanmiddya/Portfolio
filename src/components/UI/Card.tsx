import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  borderAccent?: "red" | "purple" | "none";
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hoverEffect = true,
  borderAccent = "none",
  onClick,
}) => {
  const baseStyles = "bg-[#0f0f0f]/90 border border-gray-900 rounded p-6 transition-all duration-300 relative overflow-hidden select-none";
  
  const hoverStyles = hoverEffect 
    ? "hover:-translate-y-1 hover:border-[#ff003c]/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_15px_rgba(255,0,60,0.1)]" 
    : "";
    
  const accentStyles = 
    borderAccent === "red" 
      ? "before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-gradient-to-r before:from-[#ff003c] before:to-transparent" 
      : borderAccent === "purple"
      ? "before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-gradient-to-r before:from-[#9d00ff] before:to-transparent"
      : "";

  const clickableStyles = onClick 
    ? "cursor-pointer active:scale-[0.98]" 
    : "";

  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${hoverStyles} ${accentStyles} ${clickableStyles} ${className}`}
    >
      {children}
    </div>
  );
};
export default Card;
