"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  BellRing,
  Check,
  CircleCheck,
  Clock3,
  Search,
  Server,
} from "lucide-react";
import styles from "./incident-preview.module.css";

const steps = [
  {
    label: "Triggered",
    time: "14:02",
    duration: 1500,
    icon: BellRing,
    color: "bg-red-50 text-red-600 ring-red-100",
  },
  {
    label: "Acknowledged",
    time: "14:04",
    duration: 1000,
    icon: Check,
    color: "bg-amber-50 text-amber-700 ring-amber-100",
  },
  {
    label: "Investigating",
    time: "14:06",
    duration: 1500,
    icon: Search,
    color: "bg-blue-50 text-primary ring-blue-100",
  },
  {
    label: "Resolved",
    time: "14:18",
    duration: 5000,
    icon: CircleCheck,
    color: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  },
];

export function IncidentPreview() {
  const figure = useRef<HTMLElement>(null);
  const [stage, setStage] = useState<number | null>(null);

  useEffect(() => {
    const element = figure.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let inView = false;
    let phase = 0;
    let remaining = steps[0].duration;
    let started = 0;
    let timer: number | undefined;

    function schedule() {
      setStage(phase);
      started = performance.now();
      timer = window.setTimeout(() => {
        // The extra phase fades the completed timeline before replay.
        phase = (phase + 1) % (steps.length + 1);
        remaining = steps[phase]?.duration ?? 500;
        schedule();
      }, remaining);
    }

    function sync() {
      const running = inView && motion.matches && !document.hidden;
      element?.toggleAttribute("data-paused", !running);
      if (running) {
        if (timer === undefined) schedule();
        return;
      }
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
        remaining = Math.max(0, remaining - (performance.now() - started));
      }
      if (!motion.matches) setStage(null);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.4;
        sync();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const playing = stage !== null;
  const current = Math.min(stage ?? steps.length, steps.length - 1);
  const status = steps[current];
  return (
    <figure
      ref={figure}
      data-reset={stage === steps.length || undefined}
      aria-label="Example incident timeline"
      className="mx-auto max-w-4xl rounded-2xl border bg-white text-left shadow-[0_20px_60px_-24px_#2542a030,0_3px_8px_#17337908] ring-6 ring-primary/4"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-8 sm:py-5">
        <div>
          <div className="mb-1.5 flex items-center gap-2 font-mono text-xs text-slate-500">
            <Server size={14} /> checkout-api <span aria-hidden="true">/</span>{" "}
            INC-0042
          </div>
          <h2 className="text-lg font-semibold tracking-tight">
            Elevated error rate
          </h2>
        </div>
        <span
          key={status.label}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${status.color} ${playing ? styles.badge : ""}`}
        >
          <Clock3 size={14} />{" "}
          {current === steps.length - 1 ? "Resolved in 16 min" : status.label}
        </span>
      </figcaption>
      <ol className="grid gap-(--stage-gap) p-6 [--stage-gap:2.75rem] sm:grid-cols-4 sm:gap-0 sm:py-7">
        {steps.map(({ label, time, icon: Icon, color, duration }, index) => (
          <li
            key={label}
            data-state={
              index > current
                ? "pending"
                : index === current && playing
                  ? "active"
                  : "done"
            }
            style={{ "--delay": `${duration - 900}ms` } as CSSProperties}
            className={`relative flex items-center gap-3 sm:flex-col sm:gap-1.5 ${styles.step}`}
          >
            {label !== "Resolved" && (
              <svg
                aria-hidden="true"
                className={styles.track}
                viewBox="0 0 100 32"
                preserveAspectRatio="none"
                fill="none"
                strokeWidth="1.4"
              >
                <path d="M0 16H100" vectorEffect="non-scaling-stroke" />
                <path
                  className={styles.signal}
                  vectorEffect="non-scaling-stroke"
                  d="M-160 16 H-54 C-51 16 -50 12 -47 12 S-43 23 -40 23 S-36 3 -32 3 S-28 29 -24 29 S-20 8 -17 8 S-13 20 -10 20 S-6 16 0 16 H100"
                />
              </svg>
            )}
            <span
              className={`${styles.icon} relative z-10 grid size-10 place-items-center rounded-full ring-1 outline-6 outline-white sm:mb-2 ${color}`}
            >
              <Icon size={19} />
            </span>
            <span className="text-sm font-medium">{label}</span>
            <time className="ml-auto font-mono text-xs text-slate-500 sm:ml-0">
              {time}
            </time>
          </li>
        ))}
      </ol>
    </figure>
  );
}
