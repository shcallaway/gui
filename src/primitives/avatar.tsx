import * as React from "react";

import { cn } from "../lib/utils";

function nameToInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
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
      name && !src
        ? {
            background: `hsl(${nameToHue(name)} 42% 90%)`,
            color: `hsl(${nameToHue(name)} 45% 32%)`,
          }
        : {};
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
        {src ? (
          <img
            src={src}
            alt={alt ?? ""}
            className="aspect-square h-full w-full object-cover"
          />
        ) : name ? (
          nameToInitials(name)
        ) : (
          children
        )}
      </span>
    );
  },
);
Avatar.displayName = "Avatar";

export { Avatar };
