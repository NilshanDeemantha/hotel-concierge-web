import type { ReactNode } from "react";

export type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Classes for the frame: it must set the size (and is `relative`). */
  className?: string;
  /** Optional extra classes applied directly to the inner `<Image>`. */
  imageClassName?: string;
  /** Rendered over the image. */
  children?: ReactNode;
};
