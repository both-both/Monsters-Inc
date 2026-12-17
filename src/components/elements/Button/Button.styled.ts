import styled, { css } from "styled-components";
import type { ButtonVariant } from "./Button.types";

const variants = {
  primary: css`
    background-color: ${({ theme }) => theme.color.primary};
    color: ${({ theme }) => theme.color.text};
  `,

  secondary: css`
    background-color: transparent;
    color: ${({ theme }) => theme.color.text};
    border: 1px solid ${({ theme }) => theme.color.border};
  `,
};

export const ButtonStyled = styled.button<{ $variant: ButtonVariant }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  cursor: pointer;

  ${({ $variant }) => variants[$variant]}

  &:hover {
    filter: brightness(0.9);
  }
`;
