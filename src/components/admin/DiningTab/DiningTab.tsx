"use client";

import { useState } from "react";
import { LoadError } from "@/components/admin/LoadError";
import { ADMIN_TEXT, DINING_TEXT } from "@/content/admin";
import { DiningCard } from "./DiningCard";
import { useDiningRequests } from "@/hooks/admin/useAdminData";

export function DiningTab() {
  const list = useDiningRequests();
  const [filter, setFilter] = useState("all");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <p className="text-muted">{ADMIN_TEXT.loading}</p>;
  if (list.data.length === 0) return <p className="text-muted">{DINING_TEXT.empty}</p>;
  const shown = list.data.filter((r) => filter === "all" || r.data.status === filter);

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label={DINING_TEXT.filterLabel} className="flex flex-wrap gap-2">
        {["all", ...Object.keys(DINING_TEXT.statuses)].map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            className={`min-h-11 rounded-full border border-line px-4 font-semibold ${filter === key ? "bg-brand-soft text-brand" : "text-muted"}`}
            onClick={() => setFilter(key)}
          >
            {key === "all" ? DINING_TEXT.all : DINING_TEXT.statuses[key]}
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="text-muted">{DINING_TEXT.emptyFilter}</p>}
      <ul className="grid gap-3 @3xl:grid-cols-2">
        {shown.map(({ data }) => (
          <li key={data.id}>
            <DiningCard request={data} />
          </li>
        ))}
      </ul>
    </div>
  );
}
