import styled from "styled-components";
import { resetLink, resetList } from "../../../styles/mixins";

export const NavbarStyled = styled.nav`
  ul {
    ${resetList}
    display: flex;
    gap: 2rem;
  }

  a {
    ${resetLink}
    color: ${({ theme }) => theme.color.text};
  }

  a:hover,
  a.active {
    color: ${({ theme }) => theme.color.primary};
  }
`;
