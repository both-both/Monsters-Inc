import styled from "styled-components";

export const LabelStyled = styled.label`
  display: block;
  margin-bottom: 0.25rem;
  font-size: ${({ theme }) => theme.fontSize.small};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
`;
