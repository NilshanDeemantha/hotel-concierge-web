"use client";

import { useState } from "react";
import { LoadError } from "@/components/admin/LoadError";
import { FilterPills } from "@/components/ui/FilterPills";
import { StatusNotice } from "@/components/ui/StatusNotice";
import { ADMIN_TEXT } from "@/content/admin/common";
import { DINING_TEXT } from "@/content/admin/dining";
import { useDiningRequests } from "@/hooks/admin/useAdminData";
import { DiningCard } from "./DiningCard";
import { DiningGrid, DiningStack } from "./DiningTab.styles";
import { DINING_FILTER_OPTIONS } from "./dining.utils";

export function DiningTab() {
  const list = useDiningRequests();
  const [filter, setFilter] = useState("all");

  if (list.error) return <LoadError message={list.error} onRetry={list.retry} />;
  if (!list.data) return <StatusNotice>{ADMIN_TEXT.loading}</StatusNotice>;
  if (list.data.length === 0) return <StatusNotice>{DINING_TEXT.empty}</StatusNotice>;

  const visibleRequests = list.data.filter((request) => filter === "all" || request.data.status === filter);

  return (
    <DiningStack>
      <FilterPills
        label={DINING_TEXT.filterLabel}
        options={DINING_FILTER_OPTIONS}
        value={filter}
        onChange={setFilter}
      />
      {visibleRequests.length === 0 ? <StatusNotice>{DINING_TEXT.emptyFilter}</StatusNotice> : null}
      <DiningGrid>
        {visibleRequests.map(({ data }) => (
          <li key={data.id}>
            <DiningCard request={data} />
          </li>
        ))}
      </DiningGrid>
    </DiningStack>
  );
}
