"use client";

import { useState } from "react";
import { ListFilter } from "lucide-react";

const incidents = [
  {
    title: "Payment requests timing out",
    service: "payments-api",
    severity: "Critical",
  },
  {
    title: "Search latency above 2s",
    service: "search-api",
    severity: "High",
  },
  {
    title: "Delivery queue growing",
    service: "email-worker",
    severity: "Medium",
  },
] as const;

const colors = {
  Critical: "bg-red-50 text-red-700",
  High: "bg-orange-50 text-orange-800",
  Medium: "bg-amber-50 text-amber-800",
};

export function IncidentListPreview() {
  const [filter, setFilter] = useState("All");
  const visible = incidents.filter(
    (item) => filter === "All" || item.severity === filter,
  );
  return (
    <div className="rounded-2xl border bg-white shadow-xl shadow-blue-950/5">
      <div className="flex items-center justify-between border-b p-5">
        <h3 className="font-semibold">Active incidents</h3>
        <span className="text-xs text-slate-500">Sample data</span>
      </div>
      <div
        role="group"
        aria-label="Filter by severity"
        className="flex flex-wrap items-center gap-1 p-3 sm:px-5"
      >
        <ListFilter
          size={16}
          className="mr-2 hidden text-slate-500 sm:block"
          aria-hidden="true"
        />
        {["All", ...Object.keys(colors)].map((level) => (
          <button
            key={level}
            type="button"
            aria-pressed={filter === level}
            onClick={() => setFilter(level)}
            className="cursor-pointer rounded-md px-2 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 aria-pressed:bg-primary aria-pressed:text-white sm:px-3"
          >
            {level}
          </button>
        ))}
      </div>
      <ul aria-live="polite" className="min-h-60">
        {visible.map((item) => (
          <li
            key={item.service}
            className="flex min-h-20 items-center justify-between gap-2 border-t px-4 py-3 sm:px-6"
          >
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                {item.service}
              </p>
            </div>
            <span
              className={`rounded-md px-2 py-1 text-xs font-medium ${colors[item.severity]}`}
            >
              {item.severity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
