"use client";

import { useState } from "react";
import { FilterPills } from "@/components/ui/FilterPills";
import { EXPERIENCES_SECTION, type ExperienceCategory, type ExperienceItem } from "@/content/home";
import { ExperienceCard } from "./ExperienceCard";
import { ExperiencesCount, ExperiencesFilterBar, ExperiencesGrid } from "./ExperiencesSection.styles";

type ExperiencesShowcaseProps = {
  items: readonly ExperienceItem[];
};

/** Interactive category-filterable grid of hotel & coastal experiences. */
export function ExperiencesShowcase({ items }: ExperiencesShowcaseProps) {
  const [category, setCategory] = useState<ExperienceCategory>("all");

  const filterOptions = EXPERIENCES_SECTION.filters.map((option) => ({
    ...option,
    count: option.value === "all" ? items.length : items.filter((item) => item.category === option.value).length,
  }));

  const visibleItems = category === "all" ? items : items.filter((item) => item.category === category);

  return (
    <>
      <ExperiencesFilterBar>
        <FilterPills
          label={EXPERIENCES_SECTION.filterLabel}
          options={filterOptions}
          value={category}
          onChange={setCategory}
        />
        <ExperiencesCount aria-live="polite">
          Showing {visibleItems.length} of {items.length} experiences
        </ExperiencesCount>
      </ExperiencesFilterBar>

      <ExperiencesGrid>
        {visibleItems.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </ExperiencesGrid>
    </>
  );
}
