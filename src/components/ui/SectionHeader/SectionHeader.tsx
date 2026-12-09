import { SectionDescription, SectionEyebrow, SectionHeaderRow, SectionHeading } from "./SectionHeader.styles";
import type { SectionHeaderProps } from "./SectionHeader.types";

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <SectionHeaderRow>
      <div>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <SectionHeading>{title}</SectionHeading>
      </div>
      <SectionDescription>{description}</SectionDescription>
    </SectionHeaderRow>
  );
}
