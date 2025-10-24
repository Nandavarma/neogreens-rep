import { useEffect, useRef, useState } from "react";
import BenefitCard from "./BenefitCard";

export default function BenefitCardsStack({ benefits }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const computeActive = () => {
      const container = sectionRef.current;
      if (!container) return;

      const cards = Array.from(container.querySelectorAll(".benefit-card"));
      if (!cards.length) return;

      const threshold = window.innerHeight * 1;
      let newActive = 0;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= threshold) newActive = index;
      });

      setActiveIndex((prev) => (prev === newActive ? prev : newActive));
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        computeActive();
        rafRef.current = null;
      });
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [benefits.length]);

  return (
    <div
      ref={sectionRef}
      className="relative flex flex-col items-center mt-6 md:mt-0"
    >
      {benefits.map((benefit, index) => {
        const isActive = index === activeIndex;
        const isPrevious = index < activeIndex;

        const baseClasses =
          "benefit-card sticky top-[20vh] transition-all duration-500 ease-in-out w-full max-w-[520px]";

        const zIndex = 100 + index;

        let stateClasses = "";
        if (isActive) {
          stateClasses = "scale-100 filter-none bg-white";
        } else if (isPrevious) {
          stateClasses = "scale-90 grayscale bg-gray-100";
        } else {
          stateClasses = "scale-100 filter-none bg-white";
        }

        return (
          <div
            key={benefit.title || index}
            data-index={index}
            className={`${baseClasses} ${stateClasses}${
              index < activeIndex ? "scale-90 grayscale bg-gray-100" : ""
            }
    ${index === activeIndex ? "scale-100 filter-none bg-white" : ""}`}
            style={{
              zIndex: zIndex + index,
              transformOrigin: "top center",
            }}
          >
            <BenefitCard {...benefit} />
          </div>
        );
      })}
    </div>
  );
}
