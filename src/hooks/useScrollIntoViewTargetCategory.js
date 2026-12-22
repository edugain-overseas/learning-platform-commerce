import { useEffect, useRef } from "react";

export const useScrollIntoViewTargetCategory = (targetCategoryId, isReady) => {
  const doneRef = useRef(false);

  useEffect(() => {
    if (doneRef.current || !isReady || !targetCategoryId) return;

    const targetElement = document.getElementById(
      `category-panel-${targetCategoryId}`,
    );
    if (!targetElement) return;

    doneRef.current = true;
    const id = requestAnimationFrame(() => {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(id);
  }, [targetCategoryId, isReady]);
};
