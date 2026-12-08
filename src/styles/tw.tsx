import type { ComponentProps, ElementType, ReactElement } from "react";
import { cn } from "@/utils/cn";

type StyleValue = string | false | null | undefined;
type ClassResolver<Extra extends object> = string | ((props: Extra) => StyleValue);

function stripTransientProps(props: Record<string, unknown>): Record<string, unknown> {
  const forwarded: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!key.startsWith("$")) {
      forwarded[key] = value;
    }
  }
  return forwarded;
}

/**
 * Creates a styled component wrapping an HTML tag or React component with Tailwind classes.
 *
 * - Pass a static Tailwind class string or a resolver function accepting `$`-prefixed transient props.
 * - `$`-prefixed props are automatically stripped before forwarding to the underlying element.
 * - Works in both React Server Components and Client Components with zero CSS-in-JS runtime.
 */
export function tw<T extends ElementType>(
  Tag: T,
  styles: string,
): (props: ComponentProps<T>) => ReactElement;
export function tw<T extends ElementType, Extra extends object>(
  Tag: T,
  styles: (props: Extra) => StyleValue,
): (props: ComponentProps<T> & Extra) => ReactElement;
export function tw<T extends ElementType, Extra extends object = object>(
  Tag: T,
  styles: ClassResolver<Extra>,
) {
  const Component = Tag as ElementType;

  function StyledComponent(props: ComponentProps<T> & Extra): ReactElement {
    const { className, ...rest } = props as Record<string, unknown> & { className?: string };
    const baseClass = typeof styles === "function" ? styles(props as Extra) : styles;
    const forwarded = typeof styles === "function" ? stripTransientProps(rest) : rest;
    return <Component {...forwarded} className={cn(baseClass, className)} />;
  }

  const tagName =
    typeof Tag === "string"
      ? Tag
      : (Tag as { displayName?: string; name?: string }).displayName ||
        (Tag as { name?: string }).name ||
        "Component";
  StyledComponent.displayName = `tw(${tagName})`;
  return StyledComponent;
}
