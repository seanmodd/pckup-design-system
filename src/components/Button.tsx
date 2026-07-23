import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  leadingIcon?: ReactNode;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  leadingIcon,
  isLoading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = ["pckup-button", `pckup-button--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
    >
      {isLoading ? (
        <span className="pckup-button__spinner" aria-hidden="true" />
      ) : (
        leadingIcon
      )}
      <span>{isLoading ? "Working…" : children}</span>
    </button>
  );
}
