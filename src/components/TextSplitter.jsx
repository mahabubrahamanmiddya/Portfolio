import React from "react";

export default function TextSplitter({ text, className = "", charClassName = "" }) {
  if (!text) return null;

  return (
    <span className={`text-splitter-container ${className}`}>
      {text.split(" ").map((word, wordIndex) => (
        <span 
          key={wordIndex} 
          style={{ display: "inline-block", whiteSpace: "nowrap" }}
          className="split-word"
        >
          {word.split("").map((char, charIndex) => (
            <span
              key={charIndex}
              className={`split-char ${charClassName}`}
              style={{ display: "inline-block", willChange: "transform, opacity" }}
            >
              {char}
            </span>
          ))}
          {/* Add spacing between words */}
          <span className="split-space" style={{ display: "inline-block" }}>&nbsp;</span>
        </span>
      ))}
    </span>
  );
}
