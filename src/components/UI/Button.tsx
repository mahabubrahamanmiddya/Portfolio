import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  ...props
}) => {
  // Base design: font-epic (MedievalSharp), tracking, and transition parameters
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-[0.2em] uppercase transition-all duration-300 font-epic cursor-pointer select-none active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group border border-gray-900/60 rounded px-6 py-3";
  
  // Custom cross-hatch katana wrap background (Tsuka-ito pattern) using CSS grids/gradients
  const wrapBgStyles = "bg-[#0c0c0c] bg-[linear-gradient(45deg,#150404_25%,transparent_25%),linear-gradient(-45deg,#150404_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#150404_75%),linear-gradient(-45deg,transparent_75%,#150404_75%)] bg-[size:10px_10px]";

  const variants = {
    primary: `${wrapBgStyles} text-white border-x-2 border-y border-[#ff003c]/40 hover:border-[#ff003c] hover:shadow-[0_0_20px_rgba(255,0,60,0.5)]`,
    secondary: `${wrapBgStyles} text-white border-x-2 border-y border-[#9d00ff]/40 hover:border-[#9d00ff] hover:shadow-[0_0_20px_rgba(157,0,255,0.5)]`,
    outline: "bg-transparent text-white border border-[#ff003c]/30 hover:border-[#ff003c] hover:bg-[#170404]/80 hover:shadow-[0_0_15px_rgba(255,0,60,0.25)]",
    ghost: "text-gray-400 hover:text-white bg-transparent hover:bg-white/5",
  };

  const sizes = {
    sm: "px-6 py-2.5 text-[8px]",
    md: "px-8 py-3.5 text-[10px]",
    lg: "px-10 py-4.5 text-xs"
  };

  const widthStyles = fullWidth ? "w-full" : "";
  const glowColor = variant === "secondary" ? "text-[#9d00ff]" : "text-[#ff003c]";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyles} ${className}`}
      {...props}
    >
      {/* Background slide slash effect on hover */}
      <span className="absolute inset-0 w-full h-full bg-[#ff003c]/10 origin-left transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
      
      {/* Sliding Katana Sword - Left Flank */}
      {variant !== "ghost" && (
        <span className="mr-3 shrink-0 select-none pointer-events-none block group-hover:translate-x-1.5 transition-transform duration-300">
          <svg viewBox="0 0 100 10" className={`w-10 h-2.5 ${glowColor}`} fill="currentColor">
            {/* Sword Tsuba (guard) & Hilt wrap */}
            <rect x="0" y="3.5" width="12" height="3" rx="0.5" fill="#000000" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="12" cy="5" r="1.5" fill="currentColor" />
            {/* Blade */}
            <path d="M12,4.5 L88,4.5 Q93,4.2 96,5 Q93,5.8 88,5.5 L12,5.5 Z" fill="#ffffff" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </span>
      )}

      {/* Button content (Icons + Text) */}
      <div className="flex items-center gap-1.5 relative z-10 font-bold">
        {leftIcon && <span className="inline-flex items-center">{leftIcon}</span>}
        <span className="relative transition-transform duration-300 group-hover:scale-[1.02]">{children}</span>
        {rightIcon && <span className="inline-flex items-center">{rightIcon}</span>}
      </div>

      {/* Sliding Katana Sword - Right Flank */}
      {variant !== "ghost" && (
        <span className="ml-3 shrink-0 select-none pointer-events-none block group-hover:-translate-x-1.5 transition-transform duration-300">
          <svg viewBox="0 0 100 10" className={`w-10 h-2.5 ${glowColor}`} fill="currentColor">
            {/* Blade */}
            <path d="M88,4.5 L12,4.5 Q7,4.2 4,5 Q7,5.8 12,5.5 L88,5.5 Z" fill="#ffffff" stroke="currentColor" strokeWidth="0.5" />
            {/* Tsuba & Hilt */}
            <circle cx="88" cy="5" r="1.5" fill="currentColor" />
            <rect x="88" y="3.5" width="12" height="3" rx="0.5" fill="#000000" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </span>
      )}

      {/* Metal stud corner highlights */}
      {variant !== "ghost" && (
        <>
          <span className="absolute top-0.5 left-0.5 w-1 h-1 bg-gray-500 rounded-full shadow-[0_0_2px_black]" />
          <span className="absolute top-0.5 right-0.5 w-1 h-1 bg-gray-500 rounded-full shadow-[0_0_2px_black]" />
          <span className="absolute bottom-0.5 left-0.5 w-1 h-1 bg-gray-500 rounded-full shadow-[0_0_2px_black]" />
          <span className="absolute bottom-0.5 right-0.5 w-1 h-1 bg-gray-500 rounded-full shadow-[0_0_2px_black]" />
        </>
      )}
    </button>
  );
};
export default Button;
