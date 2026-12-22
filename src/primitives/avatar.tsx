import * as React from "react";

import { hasText } from "../lib/has-text";
import { cn } from "../lib/utils";

function nameToInitials(name: string): string {
  // Letters only: "s.h.callaway@gmail.com" reads "SH", never "S.".
  const parts = name
    .split(/[^\p{L}]+/u)
    .filter((part) => part.length > 0);
  const first = parts[0] ?? "";
  const last = parts.at(-1) ?? first;
  if (parts.length === 1) return first.slice(0, 2).toUpperCase();
  return ((first[0] ?? "") + (last[0] ?? "")).toUpperCase();
}

function nameToHue(name: string): number {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

export interface AvatarProps extends React.ComponentProps<"span"> {
  /** Image source; falls back to `name` initials or `children` when absent. */
  src?: string;
  alt?: string;
  /** Pixel size; also scales fallback text. */
  size?: number;
  /** When `src` is absent, derives initials and a deterministic pastel color. */
  name?: string;
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    { className, src, alt, size = 32, name, style, children, ...props },
    ref,
  ) => {
    const initialsStyle: React.CSSProperties =
      hasText(name) && !hasText(src)
        ? {
            background: `hsl(${nameToHue(name)} 42% 90%)`,
            color: `hsl(${nameToHue(name)} 45% 32%)`,
          }
        : {};
    const fallback = hasText(name) ? nameToInitials(name) : children;
    return (
      <span
        ref={ref}
        className={cn(
          "relative flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-muted font-medium tracking-wide text-muted-foreground",
          className,
        )}
        style={{
          width: size,
          height: size,
          fontSize: size * 0.38,
          ...initialsStyle,
          ...style,
        }}
        {...props}
      >
        {hasText(src) ? (
          <img
            src={src}
            alt={alt ?? ""}
            className="aspect-square h-full w-full object-cover"
          />
        ) : (
          fallback
        )}
      </span>
    );
  },
);
Avatar.displayName = "Avatar";

export { Avatar };
