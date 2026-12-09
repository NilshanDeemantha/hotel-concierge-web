"use client";

import { useState } from "react";
import { DINING_SECTION, type MealKey, type MealShowcase } from "@/content/home";
import { formatCurrency } from "@/utils/format";
import {
  DiningLayout,
  DiningMediaColumn,
  DiningMenuCard,
  DiningMenuCta,
  DiningPhotoBadge,
  DiningPhotoCaption,
  DiningPhotoCaptionSub,
  DiningPhotoCaptionTitle,
  DiningPhotoFrame,
  DiningPhotoScrim,
  DishCourse,
  DishDescription,
  DishDietBadge,
  DishHeader,
  DishLabelRow,
  DishList,
  DishName,
  DishPrice,
  DishRow,
  DishTitleGroup,
  MealMetaIcon,
  MealMetaPill,
  MealMetaRow,
  MealNote,
  MealTabButton,
  MealTabList,
} from "./DiningSection.styles";

type DiningShowcaseProps = {
  meals: readonly MealShowcase[];
};

/** Interactive à la carte meal switcher showcasing real dishes, serving hours, and LKR pricing. */
export function DiningShowcase({ meals }: DiningShowcaseProps) {
  const [activeMealKey, setActiveMealKey] = useState<MealKey>(meals[0]?.key ?? "breakfast");
  const activeMeal = meals.find((meal) => meal.key === activeMealKey) ?? meals[0];

  return (
    <DiningLayout>
      <DiningMediaColumn>
        <DiningPhotoFrame
          src={DINING_SECTION.image}
          alt={DINING_SECTION.imageAlt}
          sizes="(min-width: 1024px) 42vw, 100vw"
          imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        >
          <DiningPhotoScrim aria-hidden="true" />
          <DiningPhotoBadge>{DINING_SECTION.imageBadge}</DiningPhotoBadge>
          <DiningPhotoCaption>
            <DiningPhotoCaptionTitle>Cooked to order by the bay</DiningPhotoCaptionTitle>
            <DiningPhotoCaptionSub>
              Terrace breakfast included · À la carte lunch &amp; candlelit dinner
            </DiningPhotoCaptionSub>
          </DiningPhotoCaption>
        </DiningPhotoFrame>

        <DiningMenuCta prompt={DINING_SECTION.menuPrompt}>{DINING_SECTION.menuCta}</DiningMenuCta>
      </DiningMediaColumn>

      <DiningMenuCard>
        <MealTabList role="tablist" aria-label={DINING_SECTION.mealTabsLabel}>
          {meals.map((meal) => {
            const active = meal.key === activeMeal.key;
            return (
              <MealTabButton
                key={meal.key}
                type="button"
                role="tab"
                id={`dining-tab-${meal.key}`}
                aria-selected={active}
                aria-controls={`dining-panel-${meal.key}`}
                $active={active}
                onClick={() => setActiveMealKey(meal.key)}
              >
                {meal.label}
              </MealTabButton>
            );
          })}
        </MealTabList>

        <div role="tabpanel" id={`dining-panel-${activeMeal.key}`} aria-labelledby={`dining-tab-${activeMeal.key}`}>
          <MealMetaRow>
            <MealMetaPill>
              <MealMetaIcon name="clock" size={14} strokeWidth={2.1} />
              <span>{activeMeal.served}</span>
            </MealMetaPill>
            <MealMetaPill>{activeMeal.prep}</MealMetaPill>
          </MealMetaRow>
          <MealNote>{activeMeal.note}</MealNote>

          <DishList>
            {activeMeal.dishes.map((dish) => (
              <DishRow key={dish.name}>
                <DishHeader>
                  <DishTitleGroup>
                    <DishName>{dish.name}</DishName>
                    <DishCourse>{dish.course}</DishCourse>
                  </DishTitleGroup>
                  <DishPrice>{formatCurrency(dish.priceLKR)}</DishPrice>
                </DishHeader>
                <DishDescription>{dish.description}</DishDescription>
                {dish.labels.length > 0 ? (
                  <DishLabelRow>
                    {dish.labels.map((label) => (
                      <DishDietBadge
                        key={label}
                        variant={label === "spicy" ? "accent" : "brand"}
                        size="xs"
                      >
                        {label}
                      </DishDietBadge>
                    ))}
                  </DishLabelRow>
                ) : null}
              </DishRow>
            ))}
          </DishList>
        </div>
      </DiningMenuCard>
    </DiningLayout>
  );
}
