import { StyledStatusNotice } from "./StatusNotice.styles";
import type { StatusNoticeProps } from "./StatusNotice.types";

/** Consistent inline status, empty-state, loading, or validation alert copy. */
export function StatusNotice({ tone = "muted", role, className, children }: StatusNoticeProps) {
  return (
    <StyledStatusNotice role={role} $tone={tone} className={className}>
      {children}
    </StyledStatusNotice>
  );
}
