import styled from "styled-components";

export const FooterStyled = styled.footer`
  background-color: ${({ theme }) => theme.color.surface};
  padding-block: 2rem;
  font-size: ${({ theme }) => theme.fontSize.small};
`;
