import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * The page gutter. One place to change horizontal rhythm, and it guarantees the
 * ≥16px side gutter the layout needs at phone width.
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: { as?: T } & ComponentProps<"div">) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)} {...props} />
  );
}
