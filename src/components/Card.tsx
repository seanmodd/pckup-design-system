import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "article" | "section" | "div";
  surface?: "canvas" | "subtle" | "warm" | "inverse";
}

export function Card({
  as: Element = "article",
  surface = "canvas",
  className,
  ...props
}: CardProps) {
  return (
    <Element
      {...props}
      className={["pckup-card", `pckup-card--${surface}`, className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
