"use client";

import styles from "./workflow.module.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BellRing,
  LayoutDashboard,
  Maximize2,
  MessagesSquare,
  History,
  Webhook,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const steps = [
  {
    icon: Webhook,
    time: "Setup",
    title: "Connect checkout-api",
    text: "The team registers its checkout service. Their monitoring tool signs alerts with the service secret and sends them to a dedicated webhook URL.",
    screen: "Webhook credentials",
    image: "service",
    width: 1336,
    height: 574,
    alt: "Checkout webhook URL and masked signing secret",
  },
  {
    icon: BellRing,
    time: "14:02",
    title: "Catch the spike in errors",
    text: "SignalOps opens a high-severity incident and notifies the team. Alex acknowledges the alert at 14:04 so teammates can see who’s responding.",
    screen: "Incident INC-0042",
    image: "alert",
    width: 1336,
    height: 1022,
    alt: "Elevated error rate alert with an Acknowledge button and the affected service",
  },
  {
    icon: MessagesSquare,
    time: "14:06",
    title: "Investigate together",
    text: "Alex checks the release while Maya checks payment logs. They share findings in the incident comments. Maya finds that only the new checkout version is failing.",
    screen: "Incident comments",
    image: "comments",
    width: 1256,
    height: 640,
    alt: "Alex and Maya split the investigation, agree on a rollback and confirm a successful test checkout in the incident comments.",
  },
  {
    icon: History,
    time: "14:18",
    title: "Verify the rollback",
    text: "Alex rolls back the release. Maya runs a test checkout and confirms the error rate is below 1%. Alex marks the incident resolved. The shared timeline records who took each action and when.",
    screen: "Incident timeline",
    image: "timeline",
    width: 1336,
    height: 676,
    alt: "Timeline showing who acknowledged, investigated and resolved the incident",
  },
  {
    icon: LayoutDashboard,
    time: "Handoff",
    title: "Brief the next shift",
    text: "The incoming team can see that checkout recovered and three incidents remain open. They can open the critical payment alert directly from the dashboard.",
    screen: "Dashboard",
    image: "dashboard",
    width: 1800,
    height: 1022,
    alt: "Resolved checkout incident alongside three active incidents on the dashboard",
  },
];

function Screenshot({ step }: { step: (typeof steps)[number] }) {
  const { screen, image, alt, width, height } = step;
  const src = `/${image}-preview.png`;
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Enlarge ${screen} screenshot`}
        className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_16px_40px_-18px_#2542a044] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
      >
        <span className="flex h-10 items-center justify-between border-b px-3 text-xs font-medium text-slate-600 sm:px-4">
          <span
            aria-hidden="true"
            className="flex gap-1.5 [&>span]:size-2.5 [&>span]:rounded-full [&>span]:border [&>span]:border-black/10"
          >
            <span className="bg-[#ff605c]" />
            <span className="bg-[#ffbd44]" />
            <span className="bg-[#28c840]" />
          </span>
          {screen}
          <span className="flex w-11 justify-end">
            <Maximize2
              size={15}
              className="text-slate-400 group-hover:text-primary"
            />
          </span>
        </span>
        <span
          className={`block p-2 sm:p-4 ${image === "comments" ? "bg-white" : "bg-background"}`}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 1023px) 92vw, 640px"
            className="w-full"
          />
        </span>
      </DialogTrigger>
      <DialogContent
        className="gap-3 sm:max-w-[min(94vw,1200px)]"
        aria-describedby={undefined}
      >
        <DialogTitle>{screen}</DialogTitle>
        <div className="max-h-[75dvh] overflow-auto rounded-lg bg-background p-2">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="1200px"
            className={
              image === "dashboard"
                ? "w-full min-w-[920px]"
                : "mx-auto w-full min-w-[560px] max-w-4xl"
            }
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Workflow() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = list.current;
    const container = element?.closest("main")?.parentElement;
    if (!element || !container) return;
    const items = Array.from(
      element.querySelectorAll<HTMLElement>("[data-step-copy]"),
    );
    function update() {
      if (!container || !element || window.innerWidth < 1024) return;
      const bounds = element.getBoundingClientRect();
      const viewport = container.getBoundingClientRect();
      if (bounds.bottom < viewport.top || bounds.top > viewport.bottom) return;
      const center = viewport.top + viewport.height / 2;
      // Move the whole timeline together so the gaps and connecting line stay intact.
      // Each step absorbs a short stretch of scrolling once it reaches the center.
      const hold =
        parseFloat(getComputedStyle(element).paddingBottom) / items.length;
      let offset = 0;
      const centers = items.map((item) => {
        const parent = item.offsetParent as HTMLElement;
        const y =
          bounds.top +
          parent.offsetTop +
          item.offsetTop +
          item.offsetHeight / 2;
        offset += Math.min(hold, Math.max(0, center - y - offset));
        return y;
      });
      element.style.setProperty("--timeline-offset", `${offset}px`);
      const distances = centers.map((y) => Math.abs(y + offset - center));
      setActive(distances.indexOf(Math.min(...distances)));
    }
    update();
    container.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      container.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="workflow"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-20"
    >
      <div data-reveal="copy" className="mx-auto max-w-2xl text-center">
        <p className="mb-4 text-sm font-medium text-primary">How it works</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Inside a 16-minute incident
        </h2>
        <p className="mt-5 text-balance leading-relaxed text-slate-600">
          In this example, 8% of checkout requests fail. See how Alex and Maya
          split the investigation and verify the fix.
        </p>
      </div>
      <div className="mx-auto mt-12 grid max-w-2xl gap-12 lg:max-w-none lg:grid-cols-[2fr_3fr]">
        <ol
          ref={list}
          style={
            {
              "--timeline-space": `${steps.length * 18}dvh`,
            } as React.CSSProperties
          }
          className="relative space-y-14 lg:space-y-0 lg:pt-[max(0rem,37dvh-7rem)] lg:pb-(--timeline-space)"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.image}
                className="relative lg:min-h-[max(18rem,42dvh)] lg:translate-y-(--timeline-offset) lg:pt-12 lg:pb-10 lg:last:min-h-[max(18rem,74dvh)]"
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-16 left-[21px] hidden h-full w-px transition-colors lg:block ${index < active ? "bg-blue-300" : "bg-slate-200"}`}
                  />
                )}
                <div
                  data-step-copy
                  data-reveal="workflow"
                  className={`${styles.copy} relative flex items-start gap-4`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-xl border outline-8 outline-white transition-colors duration-300 ${index === active ? "border-blue-100 bg-blue-50 text-primary lg:border-primary lg:bg-primary lg:text-white" : "border-blue-100 bg-blue-50 text-primary lg:border-slate-200 lg:bg-white lg:text-slate-500"}`}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="mb-2 font-mono text-xs font-medium tracking-wide text-primary">
                      0{index + 1} / 0{steps.length}{" "}
                      <span className="mx-2 text-slate-300">·</span> {step.time}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </div>
                <div
                  data-reveal="workflow"
                  className={`${styles.screen} mt-6 lg:hidden`}
                >
                  <Screenshot step={step} />
                </div>
              </li>
            );
          })}
        </ol>
        <div className="sticky top-[13dvh] hidden h-[74dvh] items-center self-start lg:flex">
          <div className="flex w-full items-center justify-center rounded-3xl border border-blue-100 bg-[#f1f5ff] bg-[radial-gradient(#345bd11c_1px,transparent_1px)] bg-size-[18px_18px] px-6 py-[5dvh]">
            <div className="w-full max-w-[70dvh]">
              <Screenshot key={active} step={steps[active]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
