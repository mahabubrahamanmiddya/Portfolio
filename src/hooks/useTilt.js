import { useEffect, useRef } from "react";

export function useTilt(options = {}) {
  const elementRef = useRef(null);

  const { max = 15, perspective = 1000, scale = 1.05 } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;

      // Calculate relative rotation angles
      const rotateX = (-mouseY / (height / 2)) * max;
      const rotateY = (mouseX / (width / 2)) * max;

      element.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
      element.style.transition = "transform 0.1s ease-out";
    };

    const handleMouseLeave = () => {
      element.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      element.style.transition = "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [max, perspective, scale]);

  return elementRef;
}
