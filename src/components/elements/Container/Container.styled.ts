import styled from "styled-components";

export const ContainerStyled = styled.div<{ $maxWidth?: string }>`
  width: min(
    90%,
    ${({ theme, $maxWidth }) => $maxWidth ?? theme.layout.contentWidth}
  );
  margin-inline: auto;
`;
