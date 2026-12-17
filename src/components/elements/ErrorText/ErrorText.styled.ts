import styled from "styled-components";

export const ErrorTextStyled = styled.span`
  display: block;
  margin-top: 0.25rem;
  font-size: ${({ theme }) => theme.fontSize.xs};
  color: ${({ theme }) => theme.color.error};
`;
