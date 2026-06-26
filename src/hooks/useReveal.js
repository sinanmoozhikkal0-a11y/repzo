import { useEffect, useRef, useState } from "react";

/**
 * useReveal – one-shot IntersectionObserver hook.
 * Returns [ref, isVisible].
 * Once the observed element enters the viewport, isVisible flips to true
 * and the observer detaches so it never re-triggers.
 *
 * @param {number} threshold  – 0–1, how much of the element must be visible
 */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

export default useReveal;
