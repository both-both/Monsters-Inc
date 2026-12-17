import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";

export type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  ariaLabel?: string;
  className?: string;
};
