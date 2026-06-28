import { useEffect, useRef } from "react";

export function useMagnetic(intensity = 0.5) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const deltaX = (mouseX - centerX) * intensity;
      const deltaY = (mouseY - centerY) * intensity;

      element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      element.style.transition = "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)";
    };

    const handleMouseLeave = () => {
      element.style.transform = `translate(0px, 0px)`;
      element.style.transition = "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [intensity]);

  return ref;
}
