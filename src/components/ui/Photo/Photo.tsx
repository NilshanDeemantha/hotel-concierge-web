import { CoverImage } from "./Photo.styles";
import type { PhotoProps } from "./Photo.types";

/** An image that fills its frame. */
export function Photo({ src, alt, sizes, priority, className, children }: PhotoProps) {
  return (
    <div className={className}>
      <CoverImage src={src} alt={alt} fill priority={priority} sizes={sizes} />
      {children}
    </div>
  );
}
