import styled from "styled-components";

export const ContentWrapperStyled = styled.section`
  width: min(90%, ${({ theme }) => theme.layout.contentWidth});
  margin-inline: auto;
  padding-block: 2rem;

  h1 {
    margin-bottom: 1.5rem;
  }
`;
