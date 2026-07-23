import type { HTMLAttributes } from "react";

export type StatusTone =
  | "neutral"
  | "information"
  | "success"
  | "warning"
  | "danger";

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
}

const icons: Record<StatusTone, string> = {
  neutral: "•",
  information: "i",
  success: "✓",
  warning: "!",
  danger: "×",
};

export function StatusBadge({
  tone = "neutral",
  className,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      {...props}
      className={["pckup-status", `pckup-status--${tone}`, className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="pckup-status__icon" aria-hidden="true">
        {icons[tone]}
      </span>
      {children}
    </span>
  );
}
