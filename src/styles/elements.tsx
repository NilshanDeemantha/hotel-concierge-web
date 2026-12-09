import { fieldStyles, sectionSpacingClass, typography } from "@/styles/primitives";
import { tw } from "@/styles/tw";

/** Shared styled typography primitives. */
export const Eyebrow = tw("p", typography.eyebrow);
export const PageTitle = tw("h1", typography.pageTitle);
export const SectionTitle = tw("h2", typography.sectionTitle);
export const CardTitle = tw("h3", typography.cardTitle);

/** Shared styled layout and section wrappers. */
export const PageSection = tw("section", sectionSpacingClass);
export const SiteMain = tw("main", "mx-auto w-full max-w-[1320px] flex-1 px-4 @xl:px-8 @4xl:px-10");
export const AdminContainer = tw("div", "@container min-h-dvh");

/** Shared styled form field primitives. */
export const FieldLabel = tw("label", fieldStyles.label);
export const FieldInput = tw("input", fieldStyles.input);
export const FieldTextarea = tw("textarea", fieldStyles.textarea);
export const FieldHint = tw("span", fieldStyles.hint);
