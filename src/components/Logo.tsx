import type { ImgHTMLAttributes } from "react";
import poweredDark from "../../assets/logos/pckup-powered-by-senpex.svg";
import poweredLight from "../../assets/logos/pckup-powered-by-senpex-reverse.svg";
import wordmarkDark from "../../assets/logos/pckup-logo-dark.svg";
import wordmarkLight from "../../assets/logos/pckup-logo-light.svg";
import iconDark from "../../assets/logos/pckup-icon-dark.svg";
import iconLight from "../../assets/logos/pckup-icon-light.svg";

export type LogoVariant = "powered" | "wordmark" | "icon";
export type LogoTone = "dark" | "light";

export interface LogoProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  variant?: LogoVariant;
  tone?: LogoTone;
  decorative?: boolean;
}

const sources: Record<LogoVariant, Record<LogoTone, string>> = {
  powered: { dark: poweredDark, light: poweredLight },
  wordmark: { dark: wordmarkDark, light: wordmarkLight },
  icon: { dark: iconDark, light: iconLight },
};

const labels: Record<LogoVariant, string> = {
  powered: "Pckup, powered by Senpex",
  wordmark: "Pckup",
  icon: "Pckup",
};

export function Logo({
  variant = "powered",
  tone = "dark",
  decorative = false,
  className,
  ...props
}: LogoProps) {
  const classes = ["pckup-logo", `pckup-logo--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <img
      {...props}
      className={classes}
      src={sources[variant][tone]}
      alt={decorative ? "" : labels[variant]}
    />
  );
}
