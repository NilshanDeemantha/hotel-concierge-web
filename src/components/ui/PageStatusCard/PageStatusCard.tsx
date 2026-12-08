import {
  PageStatusAction,
  PageStatusBody,
  PageStatusCardFrame,
  PageStatusTitle,
  PageStatusWrapper,
} from "./PageStatusCard.styles";
import type { PageStatusCardProps } from "./PageStatusCard.types";

/** Centered standalone confirmation or outcome card with a primary navigation CTA. */
export function PageStatusCard({ title, body, actionLabel, actionHref }: PageStatusCardProps) {
  return (
    <PageStatusWrapper>
      <PageStatusCardFrame variant="elevated">
        <PageStatusTitle>{title}</PageStatusTitle>
        <PageStatusBody>{body}</PageStatusBody>
        <PageStatusAction href={actionHref}>{actionLabel}</PageStatusAction>
      </PageStatusCardFrame>
    </PageStatusWrapper>
  );
}
