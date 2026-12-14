import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Pill buttons.
 *
 * Primary is an amber fill with dark text; secondary is a teal outline. Scene
 * glow comes from bloom in the canvas, so the CSS glow here stays restrained —
 * just enough to read as lit on near-black.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-amber-400 text-void hover:bg-amber-300 hover:shadow-[0_8px_40px_-8px_color-mix(in_oklab,var(--color-amber-400)_60%,transparent)]",
        secondary:
          "border border-teal-400/60 text-teal-300 hover:border-teal-400 hover:bg-teal-400/10",
        ghost: "text-text hover:bg-raised border border-transparent hover:border-line",
        outline: "border border-white/35 text-text hover:border-white/70 hover:bg-white/5",
        link: "text-teal-300 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-[0.9375rem]",
        lg: "h-13 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"button"> & ButtonBaseProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/** Same styling for navigations. Use this rather than a button with an onClick. */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof Link> & ButtonBaseProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
