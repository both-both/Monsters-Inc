import { ContainerStyled } from "./Container.styled";
import type { ContainerProps } from "./Container.types";

export const Container = ({
  as = "div",
  maxWidth,
  children,
  className,
}: ContainerProps) => {
  return (
    <ContainerStyled as={as} $maxWidth={maxWidth} className={className}>
      {children}
    </ContainerStyled>
  );
};
