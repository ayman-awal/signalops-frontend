import { GuestGuard } from "@/components/auth/auth-guard";
import { IncidentPreview } from "./incident-preview";
import { LandingMotion } from "./landing-motion";
import styles from "./page.module.css";
import { IncidentListPreview } from "@/components/incident-list-preview";
import { Workflow } from "./workflow";
import Link from "next/link";
import { Activity, ArrowDown, ArrowRight, Plus } from "lucide-react";
import { Brand } from "@/components/layout/brand";

export const metadata = {
  title: "SignalOps | Incident management for engineering teams",
  description:
    "Connect your services, receive signed webhook alerts, and coordinate incident response in one shared timeline.",
};

const questions = [
  [
    "How do I connect my first service?",
    "Create a service, choose staging or production, and copy its webhook URL and signing secret. Configure your alert source to sign requests and send them to that URL.",
  ],
  [
    "Does a test webhook create a real incident?",
    "Yes. A successful test can open a real incident. Use a staging service for your first test, then resolve the incident when you’re done.",
  ],
  [
    "Where do new alerts appear?",
    "While you’re signed in and connected, new incidents appear in a banner and in the notification bell. Open a notification to go straight to the incident.",
  ],
  [
    "What can I review after resolution?",
    "Open the resolved incident to see its timeline, status changes, and team comments. The dashboard also shows average resolution time across incidents.",
  ],
];

function SignalWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 380"
      preserveAspectRatio="none"
      className={`${styles.wave} h-full w-full fill-none stroke-primary`}
    >
      {Array.from({ length: 38 }, (_, i) => (
        <path
          style={{ animationDelay: `-${i * 0.085}s` }}
          key={i}
          strokeWidth="1.15"
          opacity={0.24 + i * 0.009}
          d={`M-10 ${110 + i * 4} C90 ${-130 + i * 12} 110 ${480 - i * 10} 204 ${195 + i * 1.2} S300 ${130 + i * 4} 354 195 S435 190 510 190`}
        />
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <GuestGuard>
      <LandingPage />
    </GuestGuard>
  );
}

function LandingPage() {
  return (
    <LandingMotion>
      <header className="border-b">
        <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-8">
          <Brand href="/" />
          <div className="flex items-center gap-4 text-sm font-medium sm:gap-7">
            <a
              href="#workflow"
              className="hidden text-slate-600 hover:text-primary sm:block"
            >
              How it works
            </a>
            <a
              className="hidden text-slate-600 hover:text-primary md:block"
              href="#preview"
            >
              Explore incidents
            </a>
            <a
              className="hidden text-slate-600 hover:text-primary md:block"
              href="#faq"
            >
              FAQ
            </a>
            <Link href="/login" className="hover:text-primary">
              Sign in
            </Link>
            <Link
              href="/register"
              className="hidden rounded-lg bg-primary px-4 py-2.5 text-white hover:bg-primary/90 min-[380px]:block"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>
      <main>
        <section className="relative isolate overflow-hidden border-b bg-linear-to-b from-white via-[#f6f9ff] to-[#eef3ff] px-4 pt-14 pb-14 text-center sm:px-8 sm:pt-20 sm:pb-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(#345bd122_1px,transparent_1px)] bg-size-[18px_18px] mask-[linear-gradient(to_right,black,transparent_40%,transparent_60%,black)]"
          />
          <div className="absolute top-24 -left-[6%] -z-10 hidden h-80 w-[36%] mask-r-from-40% sm:block">
            <SignalWave />
          </div>
          <div className="absolute top-24 -right-[6%] -z-10 hidden h-80 w-[36%] -scale-x-100 mask-r-from-40% sm:block">
            <SignalWave />
          </div>
          <p className="flex items-center justify-center gap-2 text-sm font-medium text-primary">
            <Activity size={17} /> Incident management for engineers
          </p>
          <h1 className="mt-5 text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.04] font-semibold tracking-[-0.065em]">
            From alert to
            <br />
            <span className="text-primary">resolution.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-balance text-slate-600 sm:text-lg">
            See who’s responding, share findings, and track the fix together on
            one incident page.
          </p>
          <div className="mt-8 mb-14 flex flex-wrap justify-center gap-3 text-sm font-medium">
            <Link
              href="/register"
              className="flex h-12 items-center gap-3 rounded-lg bg-primary px-5 text-white shadow-sm hover:bg-primary/90"
            >
              Get started <ArrowRight size={17} />
            </Link>
            <a
              href="#workflow"
              className="flex h-12 items-center gap-2 rounded-lg border bg-white px-4 shadow-xs hover:bg-slate-50"
            >
              See how it works <ArrowDown size={16} />
            </a>
          </div>
          <IncidentPreview />
        </section>
        <Workflow />
        <section id="preview" className="border-y bg-[#f6f9ff]">
          <div
            data-reveal="copy"
            className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24"
          >
            <div>
              <p className="mb-4 text-sm font-medium text-primary">
                Interactive preview
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Which incident needs attention first?
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                Filter by severity to find the most urgent alerts across your
                services. Try selecting Critical to see what needs an immediate
                response.
              </p>
            </div>
            <div className={styles.previewBackdrop}>
              <IncidentListPreview />
            </div>
          </div>
        </section>
        <section id="faq" className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
          <h2 className="mb-9 text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          {questions.map(([question, answer]) => (
            <details
              data-reveal="copy"
              key={question}
              className="group border-t last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-medium hover:text-primary">
                {question}
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-primary group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 pr-6 leading-relaxed text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </section>
        <section className="relative isolate overflow-hidden border-y bg-linear-to-b from-white via-[#f6f9ff] to-[#eef3ff] px-5 pt-16 pb-24 text-center sm:pt-20 sm:pb-28">
          <div className="pointer-events-none absolute inset-x-0 -bottom-14 -z-10 h-40 opacity-60 sm:-bottom-20 sm:h-60">
            <SignalWave />
          </div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Send your first alert
          </h2>
          <p className="mt-4 text-slate-600">
            Start with a staging service and a test webhook.
          </p>
          <Link
            href="/register"
            className="mt-7 inline-flex h-12 items-center gap-3 rounded-lg bg-primary px-5 text-sm font-medium text-white shadow-sm hover:bg-primary/90"
          >
            Create an account <ArrowRight size={16} />
          </Link>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-9 sm:px-8">
        <Brand href="/" />
        <nav aria-label="Footer" className="flex gap-5 text-sm text-slate-600">
          <a className="hover:text-primary" href="#workflow">
            How it works
          </a>
          <a className="hover:text-primary" href="#faq">
            FAQ
          </a>
          <Link className="hover:text-primary" href="/login">
            Sign in
          </Link>
        </nav>
      </footer>
    </LandingMotion>
  );
}
