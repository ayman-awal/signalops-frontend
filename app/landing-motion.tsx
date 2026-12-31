"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./page.module.css";

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-entered", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { root: container, threshold: 0.08 },
    );

    container
      .querySelectorAll("[data-reveal]")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className={`${styles.landing} h-dvh overflow-x-hidden overflow-y-auto bg-white text-slate-950`}
    >
      <div aria-hidden="true" className={styles.progress} />
      {children}
    </div>
  );
}
