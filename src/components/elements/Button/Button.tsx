import { ButtonStyled } from "./Button.styled";
import type { ButtonProps } from "./Button.types";

export const Button = ({
  children,
  onClick,
  type = "button", //standardværdi, som bruges, når andet ikke er angivet.
  variant = "primary", //standardværdi, som bruges, når andet ikke er angivet.
  ariaLabel,
  className,
}: ButtonProps) => {
  return (
    <ButtonStyled
      className={className}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      $variant={variant}
    >
      {children}
    </ButtonStyled>
  );
};
