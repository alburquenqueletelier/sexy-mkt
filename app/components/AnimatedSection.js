"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`futuristic-section perspective-3d ${className}`}
    >
      <div className="futuristic-scan" aria-hidden="true" />
      <div className="futuristic-glow">{children}</div>
    </section>
  );
}