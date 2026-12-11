"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders its children only once the wrapper is near the viewport.
 * Keeps a min-height placeholder so the page does not shift on first paint.
 */
export default function LazyMount({
  children,
  minHeight = 240,
  className = "",
  style,
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || shown) return;

    if (typeof IntersectionObserver !== "function") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        minHeight: shown ? undefined : minHeight,
        ...style,
      }}
    >
      {shown ? children : null}
    </div>
  );
}
