import styled from "styled-components";

export const LoginFormStyled = styled.form`
  max-width: 400px;
  padding: 1.5rem;
  background-color: ${({ theme }) => theme.color.surface};
  border-radius: ${({ theme }) => theme.radius.lg};
`;
