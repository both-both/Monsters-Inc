import styled from "styled-components";

export const Section = styled.section`
  padding-block: ${({ theme }) => theme.space.xxl};
`;

export const Flex = styled.div<{
  $gap?: string;
  $direction?: "row" | "column";
}>`
  display: flex;
  flex-direction: ${({ $direction = "row" }) => $direction};
  gap: ${({ $gap, theme }) => $gap ?? theme.space.md};
`;

export const Grid = styled.div<{ $cols?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 3 }) => $cols}, 1fr);
  gap: ${({ theme }) => theme.space.md};
`;
